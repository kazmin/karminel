(() => {
  document.documentElement.classList.remove("no-js");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Nav border on scroll
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Reveal on scroll
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      }),
      { threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
  }

  // Dojoto attendance demo: tap a face to toggle present (local only, like the homepage demo on dojoto.net)
  const demo = document.getElementById("demo-attendance");
  if (demo) {
    const tiles = [...demo.querySelectorAll(".tile")];
    const count = demo.querySelector("[data-count]");
    demo.addEventListener("click", (e) => {
      const tile = e.target.closest(".tile");
      if (!tile) return;
      tile.setAttribute("aria-pressed", String(tile.getAttribute("aria-pressed") !== "true"));
      count.textContent = tiles.filter((t) => t.getAttribute("aria-pressed") === "true").length;
    });
  }
})();
