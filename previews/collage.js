const viewport = document.querySelector('.collage-viewport');
let gesture;
let suppressClick = false;

viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;

const motionButton = document.querySelector('.collage-motion-toggle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let paused = false;
let hovered = false;
let resumeAfter = 0;
let previousTime;
let driftPosition = viewport.scrollLeft;
let direction = 1;

function pauseForInteraction() {
  resumeAfter = performance.now() + 2200;
}

function updateMotionButton() {
  motionButton.hidden = reducedMotion.matches;
  motionButton.textContent = paused ? 'Resume motion' : 'Pause motion';
}

motionButton.addEventListener('click', () => {
  paused = !paused;
  updateMotionButton();
});

reducedMotion.addEventListener('change', updateMotionButton);
updateMotionButton();

viewport.addEventListener('pointerenter', event => { hovered = event.pointerType === 'mouse'; });
viewport.addEventListener('pointerleave', () => { hovered = false; });
viewport.addEventListener('wheel', pauseForInteraction, { passive: true });
viewport.addEventListener('pointerup', pauseForInteraction);

function floatCollage(time) {
  const elapsed = previousTime === undefined ? 0 : Math.min(time - previousTime, 40);
  previousTime = time;
  const limit = viewport.scrollWidth - viewport.clientWidth;
  const interacting = hovered || gesture || viewport.matches(':focus-within') || time < resumeAfter;

  if (paused || reducedMotion.matches || interacting || !limit) {
    driftPosition = viewport.scrollLeft;
  } else {
    driftPosition = Math.min(limit, Math.max(0, driftPosition + direction * elapsed * .014));
    viewport.scrollLeft = driftPosition;
    if (driftPosition === limit) direction = -1;
    if (driftPosition === 0) direction = 1;
  }

  requestAnimationFrame(floatCollage);
}

requestAnimationFrame(floatCollage);

viewport.addEventListener('pointerdown', event => {
  suppressClick = false;
  pauseForInteraction();
  if (event.pointerType !== 'mouse' || event.button !== 0) return;
  gesture = { id: event.pointerId, x: event.clientX, left: viewport.scrollLeft, dragging: false };
});

viewport.addEventListener('pointermove', event => {
  if (gesture?.id !== event.pointerId) return;
  const distance = event.clientX - gesture.x;
  if (!gesture.dragging) {
    if (Math.abs(distance) < 6) return;
    gesture.dragging = true;
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add('is-dragging');
  }
  viewport.scrollLeft = gesture.left - distance;
});

function endDrag(event) {
  if (gesture?.id !== event.pointerId) return;
  pauseForInteraction();
  suppressClick = gesture.dragging;
  gesture = undefined;
  viewport.classList.remove('is-dragging');
}

window.addEventListener('pointerup', endDrag);
window.addEventListener('pointercancel', endDrag);
viewport.addEventListener('lostpointercapture', endDrag);
viewport.addEventListener('dragstart', event => event.preventDefault());
viewport.addEventListener('click', event => {
  if (!suppressClick || event.detail === 0) return;
  suppressClick = false;
  event.preventDefault();
  event.stopPropagation();
}, true);
