const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.13 });
  revealItems.forEach((item) => revealObserver.observe(item));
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


const zoomHero = document.querySelector('[data-scroll-zoom]');
const heroVisual = document.querySelector('.hero-visual');
const heroStage = document.querySelector('.hero-stage');
const heroContent = document.querySelector('.hero-content');
const heroDetails = document.querySelectorAll('.hero-side-note, .hero-bottom, .hero-index');
const interludeImage = document.querySelector('.interlude-image');
const routeSection = document.querySelector('.route-section');
let motionFrame = 0;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function updateScrollMotion() {
  motionFrame = 0;
  if (zoomHero && heroVisual) {
    const bounds = zoomHero.getBoundingClientRect();
    const viewportWidth = heroStage.clientWidth;
    const viewportHeight = heroStage.clientHeight;
    const travel = Math.max(1, zoomHero.offsetHeight - viewportHeight);
    const progress = clamp(-bounds.top / travel, 0, 1);
    const startWidth = Math.min(viewportWidth * 0.86, 1360);
    const startHeight = viewportHeight * 0.76;
    heroVisual.style.width = `${startWidth + (viewportWidth - startWidth) * progress}px`;
    heroVisual.style.height = `${startHeight + (viewportHeight - startHeight) * progress}px`;
    heroVisual.style.borderRadius = `${4 * (1 - progress)}px`;
    heroContent.style.opacity = String(1 - clamp(progress / 0.72, 0, 1));
    heroContent.style.setProperty('--copy-shift', `${-18 * progress}px`);
    heroDetails.forEach((detail) => { detail.style.opacity = String(1 - clamp(progress / 0.72, 0, 1)); });
  }

  if (interludeImage) {
    const bounds = interludeImage.parentElement.getBoundingClientRect();
    const centerOffset = (bounds.top + bounds.height / 2) - window.innerHeight / 2;
    interludeImage.style.setProperty('--parallax-y', `${clamp(-centerOffset * 0.045, -28, 28)}px`);
  }

  if (routeSection) {
    const bounds = routeSection.getBoundingClientRect();
    const progress = clamp((window.innerHeight - bounds.top) / (bounds.height * 0.68), 0, 1);
    routeSection.style.setProperty('--route-progress', progress.toFixed(3));
  }
}

function requestScrollMotion() {
  if (!motionFrame) motionFrame = window.requestAnimationFrame(updateScrollMotion);
}

window.addEventListener('scroll', requestScrollMotion, { passive: true });
window.addEventListener('resize', requestScrollMotion);
requestScrollMotion();

const filmVideo = document.querySelector('.film-video');
const soundToggle = document.querySelector('.sound-toggle');
soundToggle.addEventListener('click', () => {
  filmVideo.muted = !filmVideo.muted;
  soundToggle.setAttribute('aria-pressed', String(!filmVideo.muted));
  soundToggle.setAttribute('aria-label', filmVideo.muted ? 'Включить звук' : 'Выключить звук');
  soundToggle.querySelector('.sound-label').textContent = filmVideo.muted ? 'Включить звук' : 'Выключить звук';
  soundToggle.querySelector('.sound-icon').textContent = filmVideo.muted ? '♪' : '♫';
});

document.querySelector('#year').textContent = new Date().getFullYear();
