document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
const resources = document.querySelector('.resources-menu');
const header = document.querySelector('.top');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
  if (!open) resources.open = false;
}
menu.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (resources.open) {
    resources.open = false;
    resources.querySelector('summary').focus();
  } else if (navigation.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
function dismiss(event) {
  if (!resources.contains(event.target)) resources.open = false;
  if (!header.contains(event.target)) setMenu(false);
}
document.addEventListener('click', dismiss);
document.addEventListener('focusin', dismiss);
matchMedia('(max-width:720px)').addEventListener('change', () => setMenu(false));

const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const gallery = document.querySelector('.hero-visual');
if (gallery) {
  const photos = [...gallery.querySelectorAll('picture')];
  const caption = gallery.querySelector('.room-caption strong');
  let current = 0;
  let requested = 0;
  async function show(direction) {
    requested = (requested + direction + photos.length) % photos.length;
    const index = requested;
    const next = photos[index];
    const img = next.querySelector('img');
    img.loading = 'eager';
    try { await img.decode(); } catch { return; }
    if (index !== requested || current === index) return;
    const old = photos[current];
    current = index;
    photos.forEach(photo => {
      photo.hidden = photo !== next && photo !== old;
      photo.classList.remove('enter');
      photo.style.zIndex = photo === next ? '1' : '0';
    });
    caption.textContent = next.dataset.room;
    if (!reduced.matches) next.classList.add('enter');
    window.setTimeout(() => { if (current === index) old.hidden = true; }, reduced.matches ? 0 : 420);
  }
  gallery.querySelectorAll('button').forEach((button, i) => {
    button.addEventListener('click', () => show(i ? 1 : -1));
  });
}
if (!reduced.matches && 'IntersectionObserver' in window) {
  // Start an entrance only on arrival. Content is never hidden while waiting for JS.
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting, boundingClientRect}) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      if (boundingClientRect.top < 0 || target.matches(':focus-within')) return;
      target.classList.add('appear');
    });
  }, {rootMargin:'0px 0px -4% 0px'});
  document.querySelectorAll('.split > *, .section-heading, .project > *, .founder > *, .endcap, .card, .recommendation, .workflow-list li, .case-detail > *, .prose > h2').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    if (el.matches('.card,.workflow-list li,.recommendation')) {
      const index = [...el.parentElement.children].indexOf(el);
      el.style.setProperty('--delay', (index % 3) * 85 + 'ms');
    }
    observer.observe(el);
  });
}
