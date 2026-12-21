// Small, dependency-free touches: local time, sticky header state, scroll reveals.

(function () {
  "use strict";

  // Local time in Abuja (WAT, UTC+1) — shows the page is alive without a framework.
  const clock = document.getElementById("local-time");

  function paintClock() {
    if (!clock) return;
    const now = new Date();
    const time = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Lagos",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(now);
    clock.textContent = time + " WAT";
    clock.setAttribute("datetime", now.toISOString());
  }

  paintClock();
  window.setInterval(paintClock, 30_000);

  // Keep the footer honest.
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Sticky header gets a hairline once the page scrolls.
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Reveal sections as they enter the viewport.
  const reveals = document.querySelectorAll(".reveal");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reveals.length) return;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.15 }
  );

  reveals.forEach((node) => observer.observe(node));
})();
