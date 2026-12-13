/* ==========================================================================
   Fera home page
   - Hero carousel with Swiper (external library), with a pause button
   - Fade-in on scroll: a CSS @keyframes animation started by IntersectionObserver
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Hero carousel ----------
     The first slide shows without any JavaScript, so Swiper (150 KB) is loaded
     only after the page has finished loading. That keeps it from competing with
     the hero image for bandwidth (better PageSpeed score). */
  function loadSwiper(callback) {
    if (window.Swiper) { callback(); return; }
    var script = document.createElement("script");
    script.src = "swiper-bundle.min.js";
    script.onload = callback;
    document.body.appendChild(script);
  }

  function startHero() {
    if (!window.Swiper) { return; }
    var hero = new Swiper(".hero-swiper", {
      rewind: true,
      speed: 700,
      effect: "fade",
      fadeEffect: { crossFade: true },
      autoplay: reduceMotion ? false : { delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true },
      keyboard: { enabled: true, onlyInViewport: true },
      navigation: { prevEl: ".hero-prev", nextEl: ".hero-next" },
      pagination: { el: ".hero-pagination", clickable: true },
      a11y: {
        enabled: true,
        prevSlideMessage: "Previous slide",
        nextSlideMessage: "Next slide",
        paginationBulletMessage: "Go to slide {{index}}",
        slideLabelMessage: "{{index}} of {{slidesLength}}"
      }
    });

    /* Pause/play control (WCAG 2.2.2: users must be able to stop moving content) */
    var pauseBtn = document.querySelector(".hero-pause");
    var pauseLabel = pauseBtn.querySelector(".visually-hidden");

    function setPaused(paused) {
      pauseBtn.setAttribute("aria-pressed", String(paused));
      pauseLabel.textContent = paused ? "Play slideshow" : "Pause slideshow";
    }

    if (reduceMotion) {
      setPaused(true);
    }

    pauseBtn.addEventListener("click", function () {
      var paused = pauseBtn.getAttribute("aria-pressed") === "true";
      if (paused) {
        hero.autoplay.start();
      } else {
        hero.autoplay.stop();
      }
      setPaused(!paused);
    });
  }

  if (document.readyState === "complete") {
    loadSwiper(startHero);
  } else {
    window.addEventListener("load", function () { loadSwiper(startHero); });
  }

  /* ---------- Fade-in on scroll ----------
     A small IntersectionObserver adds .in-view when a card scrolls into view;
     the fade-up @keyframes animation in styles.css does the rest. Nothing is
     hidden before that, so the page reads fine without JavaScript. */
  if ("IntersectionObserver" in window && !reduceMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });

    document.querySelectorAll(".collection-card, .product-grid .product-card, .manifesto-inner").forEach(function (el) {
      observer.observe(el);
    });
  }
})();
