/* ==========================================================================
   Fera home page
   - Hero carousel with Swiper (external library), with a pause button
   - Scroll reveal animations with GSAP + ScrollTrigger (external library)
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Hero carousel ---------- */
  if (window.Swiper) {
    var hero = new Swiper(".hero-swiper", {
      loop: true,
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

  /* ---------- Scroll reveals ---------- */
  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".hero-swiper .swiper-slide-active .hero-content > *", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out"
    });

    ScrollTrigger.batch(".collection-card, .product-card", {
      start: "top 90%",
      once: true,
      onEnter: function (cards) {
        gsap.from(cards, { y: 40, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" });
      }
    });

    gsap.from(".manifesto-inner", {
      scrollTrigger: { trigger: ".manifesto", start: "top 80%", once: true },
      scale: 0.94,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out"
    });
  }
})();
