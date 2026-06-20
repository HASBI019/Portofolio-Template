// === FITUR: Glow Cursor ===
// Pakai requestAnimationFrame biar gak ngerender ulang tiap pixel mouse gerak.
// Ini perbaikan utama dari versi sebelumnya yang delay/berat.
(function () {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;

  let mouseX = 0, mouseY = 0;
  let ticking = false;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!ticking) {
      requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${mouseX - 160}px, ${mouseY - 160}px, 0)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();
