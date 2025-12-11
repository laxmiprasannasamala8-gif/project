// set footer year if present
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Explore button scrolls to services section
const exploreBtn = document.getElementById('exploreBtn');
const servicesSection = document.getElementById('services');
if (exploreBtn && servicesSection) {
  exploreBtn.addEventListener('click', (e) => {
    e.preventDefault();
    servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

/* Slider: show exactly 3 cards at a time and slide by 3
   Implementation: compute card width (including gap) and scroll viewport by 3*cardWidth
*/
(function () {
  const viewport = document.getElementById('viewport');
  const track = document.getElementById('track');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  function getCardWidth() {
    const card = track.querySelector('.service-card');
    if (!card) return 360; // fallback
    const rect = card.getBoundingClientRect();
    const style = window.getComputedStyle(track);
    // gap is 18px in CSS; if changed, adjust here or compute from layout
    const gap = 18;
    return Math.round(rect.width + gap);
  }

  function scrollByGroups(direction = 1) {
    // direction: 1 = next, -1 = prev
    const step = getCardWidth() * 3; // move 3 cards per click
    viewport.scrollBy({ left: step * direction, behavior: 'smooth' });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => scrollByGroups(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => scrollByGroups(1));

  // keyboard support
  viewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') scrollByGroups(1);
    if (e.key === 'ArrowLeft') scrollByGroups(-1);
  });

  // touch swipe: track starting X and scroll accordingly (single-card feel)
  let startX = 0;
  let isTouching = false;
  viewport.addEventListener('touchstart', (e) => {
    isTouching = true;
    startX = e.touches[0].clientX;
  }, { passive: true });

  viewport.addEventListener('touchmove', (e) => {
    if (!isTouching) return;
    const currentX = e.touches[0].clientX;
    const dx = startX - currentX;
    // small drag moves the viewport, but we do not snap here
    viewport.scrollLeft += dx;
    startX = currentX;
  }, { passive: true });

  viewport.addEventListener('touchend', () => { isTouching = false; });

})();