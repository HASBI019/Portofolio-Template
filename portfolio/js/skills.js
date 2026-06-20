// === FITUR: Skill Bar Animation ===
// Bar skill keisi otomatis pas section tech stack masuk layar.
(function () {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.fill + '%';
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  bars.forEach((el) => io.observe(el));
})();
