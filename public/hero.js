// Hero: the pause button for the moving photograph (anything moving past 5 s can be stopped).
const hero = document.querySelector('.hero--cinema');
const btn = hero && hero.querySelector('[data-cine-pause]');
if (btn) {
  btn.addEventListener('click', () => {
    const paused = hero.classList.toggle('is-paused');
    btn.setAttribute('aria-pressed', String(paused));
    btn.setAttribute('aria-label', paused ? 'Play the hero animation' : 'Pause the hero animation');
    btn.innerHTML = paused
      ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3l8 5-8 5z" fill="currentColor"/></svg>'
      : '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3h2v10H5zM9 3h2v10H9z" fill="currentColor"/></svg>';
  });
}
