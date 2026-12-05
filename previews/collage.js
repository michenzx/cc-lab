const collage = document.querySelector('.work-previews');
const motionButton = collage.querySelector('.collage-motion-toggle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function updateMotionButton() {
  motionButton.hidden = reducedMotion.matches;
}

motionButton.addEventListener('click', () => {
  const paused = collage.classList.toggle('is-motion-paused');
  motionButton.textContent = paused ? 'Resume motion' : 'Pause motion';
});

reducedMotion.addEventListener('change', updateMotionButton);
updateMotionButton();
