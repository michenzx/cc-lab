const viewport = document.querySelector('.collage-viewport');
let gesture;
let suppressClick = false;

viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;

viewport.addEventListener('pointerdown', event => {
  suppressClick = false;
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
