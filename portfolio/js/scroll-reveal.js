// === FITUR: Scroll Reveal ===
// Elemen dengan class .reveal / .reveal-left / .reveal-right / .reveal-scale
// bakal muncul dengan arah masing-masing pas masuk viewport — biar berasa
// kayak transisi pindah slide tiap section/card.
(function () {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (!revealEls.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach((el) => io.observe(el));
})();
