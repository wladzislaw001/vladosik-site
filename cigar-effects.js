const smokeTexture = new URL('./media/gravity-smoke.webp', document.currentScript.src);
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
for (const room of document.querySelectorAll('[data-cigar-art][data-cigar-point]')) {
  const backdrop = new Image();
  const [tipX, tipY] = room.dataset.cigarPoint.split(',').map(Number);
  const effect = document.createElement('span');
  effect.className = 'cigar-effect';
  effect.setAttribute('aria-hidden', 'true');
  effect.innerHTML = '<span class="cigar-ember"></span><span class="cigar-smoke"><img alt=""><img alt=""></span>';
  effect.querySelectorAll('img').forEach(image => image.src = smokeTexture.href);
  room.prepend(effect);

  function placeEffect() {
    const {clientWidth: width, clientHeight: height} = room;
    if (!width || !height || !backdrop.naturalWidth) return;
    const artFitsWidth = room.classList.contains('gravity-music');
    const scale = artFitsWidth ? width / backdrop.naturalWidth :
      Math.max(width / backdrop.naturalWidth, height / backdrop.naturalHeight);
    const artWidth = backdrop.naturalWidth * scale;
    const artHeight = backdrop.naturalHeight * scale;
    const style = getComputedStyle(room);
    const x = artWidth * tipX + (width - artWidth) * parseFloat(style.backgroundPositionX) / 100;
    const y = artHeight * tipY + (height - artHeight) * parseFloat(style.backgroundPositionY) / 100;
    effect.style.left = x + 'px';
    effect.style.top = y + 'px';
    effect.style.setProperty('--smoke-width', artWidth * .071 + 'px');
    effect.style.setProperty('--ember-size', Math.max(4, artWidth * .0035) + 'px');
    effect.hidden = x < 0 || x > width || y < 0 || y > height;
  }

  backdrop.addEventListener('load', placeEffect);
  effect.hidden = true;
  backdrop.src = room.dataset.cigarArt;
  new ResizeObserver(placeEffect).observe(room);
  const updateMotion = () => effect.classList.toggle('still', motionPreference.matches);
  motionPreference.addEventListener('change', updateMotion);
  updateMotion();
}
