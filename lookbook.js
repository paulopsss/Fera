/* ==========================================================================
   Fera lookbook: scroll-driven animations with GSAP + ScrollTrigger
   Images slide in from the side and drift slightly (parallax) as you scroll.
   Skipped entirely when the user prefers reduced motion.
   ========================================================================== */
(function () {
  "use strict";

  if (!window.gsap || !window.ScrollTrigger) { return; }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { return; }

  gsap.registerPlugin(ScrollTrigger);

  /* Text only slides, it never fades: contrast checkers (WAVE) read
     faded-out text as "very low contrast" before you scroll to it. */
  gsap.from(".page-head-dark h1, .page-head-dark p", {
    y: 40,
    duration: 0.9,
    stagger: 0.15,
    ease: "power3.out"
  });

  document.querySelectorAll(".look").forEach(function (section) {
    var flip = section.classList.contains("look-flip");
    var media = section.querySelector(".look-media");
    var text = section.querySelector(".look-text");

    gsap.from(media, {
      scrollTrigger: { trigger: section, start: "top 75%", once: true },
      x: flip ? 80 : -80,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });

    gsap.from(text.children, {
      scrollTrigger: { trigger: section, start: "top 70%", once: true },
      y: 30,
      duration: 0.7,
      stagger: 0.08,
      ease: "power2.out"
    });

    /* Gentle parallax on the image while the section is on screen */
    gsap.to(media.querySelector("img"), {
      scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
      y: -40,
      ease: "none"
    });
  });
})();
