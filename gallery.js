const filters = document.querySelectorAll('.filter-chip');
const cards = document.querySelectorAll('.gallery-card');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('figcaption');
let returnFocusTo = null;
let closeTimer = null;

const closeLightbox = () => {
  if (!lightbox.open || lightbox.dataset.closing === 'true') return;
  lightbox.dataset.closing = 'true';
  lightbox.classList.remove('is-visible');
  window.clearTimeout(closeTimer);
  const fadeDuration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 700;
  closeTimer = window.setTimeout(() => lightbox.close(), fadeDuration);
};

filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    filters.forEach((item) => {
      const active = item === filter;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    const category = filter.dataset.filter;
    cards.forEach((card) => {
      const visible = category === 'all' || card.dataset.category === category;
      card.hidden = !visible;
    });
  });
});

document.querySelectorAll('.gallery-photo, .city-photo-button').forEach((photo) => {
  photo.addEventListener('click', () => {
    const image = photo.querySelector('img');
    returnFocusTo = photo;
    lightboxImage.src = photo.dataset.full;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = photo.dataset.caption;
    lightbox.showModal();
    lightbox.dataset.closing = 'false';
    requestAnimationFrame(() => requestAnimationFrame(() => lightbox.classList.add('is-visible')));
  });
});

lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
lightbox.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeLightbox();
});
lightbox.addEventListener('close', () => {
  window.clearTimeout(closeTimer);
  lightbox.classList.remove('is-visible');
  lightbox.dataset.closing = 'false';
  lightboxImage.removeAttribute('src');
  if (returnFocusTo?.isConnected) returnFocusTo.focus({ preventScroll: true });
  returnFocusTo = null;
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  revealItems.forEach((item) => {
    const observer = new IntersectionObserver(([entry], currentObserver) => {
      if (entry.isIntersecting) {
        item.classList.add('is-visible');
        currentObserver.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
  mainNav.classList.toggle('is-open', !isOpen);
});
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Открыть меню');
    mainNav.classList.remove('is-open');
  });
});
