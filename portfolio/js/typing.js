// === FITUR: Terminal Typing Effect (hero) ===
(function () {
  const typedEl = document.getElementById('typed');
  if (!typedEl) return;

  const text = 'whoami';
  let i = 0;

  function typeChar() {
    if (i <= text.length) {
      typedEl.textContent = text.slice(0, i);
      i++;
      setTimeout(typeChar, 100);
    } else {
      setTimeout(revealHero, 250);
    }
  }

  function revealHero() {
    const title = document.getElementById('hero-title');
    const tag = document.getElementById('hero-tag');
    const actions = document.getElementById('hero-actions');
    const photo = document.getElementById('hero-photo');
    if (photo) photo.classList.add('fade-in');
    if (title) setTimeout(() => title.classList.add('fade-in'), 100);
    if (tag) setTimeout(() => tag.classList.add('fade-in'), 220);
    if (actions) setTimeout(() => actions.classList.add('fade-in'), 340);
  }

  window.addEventListener('load', () => setTimeout(typeChar, 350));
})();
