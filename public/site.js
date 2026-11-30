// Addwize: the page's only script. Reveal-on-scroll, the header condense, the phone menu and the enquiry form.
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. reveal and rise: add .is-in once, when a block is about 15% in view
const targets = document.querySelectorAll('.ae-reveal, .ae-rise, [data-rise-group]');
if (reduce || !('IntersectionObserver' in window)) {
  targets.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { threshold: 0.15 });
  // wait for the loading screen to lift before the hero animates in
  const loading = document.querySelector('.loader') && !root.classList.contains('seen');
  setTimeout(() => targets.forEach((el) => io.observe(el)), loading ? 1900 : 0);
}
window.__aeReady = true;

// 2. header condenses after the first scroll
const header = document.querySelector('.site-header');
const onScroll = () => header && header.classList.toggle('is-condensed', scrollY > 24);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// the phone quick-action bar appears once the hero's own buttons have scrolled away
const hero = document.querySelector('.hero');
if (hero && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => root.classList.toggle('show-bar', !e.isIntersecting), { threshold: 0.05 }).observe(hero);
} else root.classList.add('show-bar');

// 3. phone menu
const toggle = document.querySelector('.nav-toggle');
const panel = document.getElementById('nav-panel');
const setMenu = (open) => {
  root.classList.toggle('nav-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  panel.hidden = !open;
};
if (toggle && panel) {
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  panel.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('nav-open')) { setMenu(false); toggle.focus(); } });
}

// 4. enquiry form: check required fields, then send to Web3Forms (or open the mail app while no key is set)
const form = document.querySelector('form[data-enquiry]');
if (form) {
  const status = form.querySelector('[data-form-status]');
  const button = form.querySelector('button[type="submit"]');
  const check = (input) => {
    const err = document.getElementById(input.getAttribute('aria-describedby'));
    const ok = input.checkValidity() && (!input.required || input.value.trim() !== '');
    input.setAttribute('aria-invalid', String(!ok));
    if (err) err.hidden = ok;
    return ok;
  };
  form.querySelectorAll('input[aria-describedby], textarea[aria-describedby]').forEach((i) => {
    i.addEventListener('blur', () => { if (i.value) check(i); });
    i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') check(i); });
  });
  form.addEventListener('submit', async (e) => {
    const fields = [...form.querySelectorAll('input[aria-describedby], textarea[aria-describedby]')];
    const bad = fields.filter((f) => !check(f));
    if (bad.length) { e.preventDefault(); bad[0].focus(); return; }
    const endpoint = form.dataset.endpoint;
    if (!endpoint) return; // mailto fallback: let the browser open the mail app
    e.preventDefault();
    button.setAttribute('aria-busy', 'true'); button.disabled = true;
    status.classList.remove('is-error'); status.textContent = 'Sending…';
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      status.textContent = form.dataset.sent;
    } catch {
      status.classList.add('is-error');
      status.textContent = 'That did not send. Please message us on WhatsApp instead.';
    } finally {
      button.removeAttribute('aria-busy'); button.disabled = false;
    }
  });
}
