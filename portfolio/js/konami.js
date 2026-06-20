// === FITUR: Easter Egg (Konami Code) ===
// Tekan: Up Up Down Down Left Right Left Right B A
(function () {
  const achievement = document.getElementById('achievement');
  if (!achievement) return;

  const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let index = 0;

  document.addEventListener('keydown', (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === konami[index]) {
      index++;
      if (index === konami.length) {
        showAchievement();
        index = 0;
      }
    } else {
      index = (key === konami[0]) ? 1 : 0;
    }
  });

  function showAchievement() {
    achievement.classList.add('show');
    setTimeout(() => achievement.classList.remove('show'), 3500);
  }
})();
