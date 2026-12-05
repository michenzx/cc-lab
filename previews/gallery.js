const gallery = document.querySelector('.work-previews');
const strip = gallery.querySelector('.preview-slides');
const slides = [...strip.children];
const slideLinks = slides.map(slide => slide.matches('a') ? [slide] : [...slide.querySelectorAll('a')]);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let frame = 0;

function updateGallery() {
  frame = 0;
  if (motion.matches) return;

  const bounds = gallery.getBoundingClientRect();
  const windowHeight = gallery.firstElementChild.clientHeight;
  const distance = bounds.height - windowHeight;
  const progress = Math.min(1, Math.max(0, -bounds.top / distance));
  const position = progress * (slides.length - 1);

  strip.style.transform = `translateX(${-100 * position}%)`;
  slideLinks.forEach((links, index) => {
    links.forEach(link => { link.tabIndex = index === Math.round(position) ? 0 : -1; });
  });
}

function scheduleUpdate() {
  if (!frame) frame = requestAnimationFrame(updateGallery);
}

function applyMotionPreference() {
  gallery.classList.toggle('is-scroll-driven', !motion.matches);
  if (motion.matches) {
    strip.style.removeProperty('transform');
    slideLinks.flat().forEach(link => link.removeAttribute('tabindex'));
  }
  scheduleUpdate();
}

addEventListener('scroll', scheduleUpdate, { passive: true });
addEventListener('resize', scheduleUpdate);
motion.addEventListener('change', applyMotionPreference);
applyMotionPreference();
