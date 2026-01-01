document.addEventListener('DOMContentLoaded', () => {

 /* =====================================================
    CHOOSE SCHOOL – MOBILE / TABLET SLIDER
 ===================================================== */
 const slider = document.getElementById('schoolSlider');
 const pagination = document.getElementById('sliderPagination');

 if (slider && pagination) {
  const cards = [...slider.querySelectorAll('.card')];

  // Create dots
  const dots = cards.map((card, index) => {
   card.dataset.index = index;

   const dot = document.createElement('button');
   dot.className = 'dot';
   dot.type = 'button';
   if (index === 0) dot.classList.add('active');

   dot.addEventListener('click', () => {
    slider.scrollTo({
     left: card.offsetLeft - slider.offsetLeft,
     behavior: 'smooth'
    });
   });

   pagination.appendChild(dot);
   return dot;
  });

  // Intersection Observer
  const observer = new IntersectionObserver(
   entries => {
    entries.forEach(entry => {
     if (!entry.isIntersecting) return;

     const index = entry.target.dataset.index;
     dots.forEach(d => d.classList.remove('active'));
     dots[index]?.classList.add('active');
    });
   },
   {
    root: slider,
    threshold: 0.6
   }
  );

  cards.forEach(card => observer.observe(card));
 }


 /* =====================================================
    EXHIBITION CARDS SLIDER
 ===================================================== */
 const track = document.querySelector('.exhibition-track');
 const prev = document.querySelector('.exhibition-control-prev');
 const next = document.querySelector('.exhibition-control-next');

 if (!track || !prev || !next) return;

 track.setAttribute('tabindex', '0');

 const getSlideWidth = () => {
  const slide = track.querySelector('.exhibition-slide');
  if (!slide) return 0;

  const gap = parseFloat(getComputedStyle(track).gap) || 0;
  return slide.offsetWidth + gap;
 };

 const updateControls = () => {
  const maxScroll = track.scrollWidth - track.clientWidth;

  prev.classList.toggle('is-disabled', track.scrollLeft <= 5);
  prev.classList.toggle('is-enabled', track.scrollLeft > 5);

  next.classList.toggle(
   'is-disabled',
   track.scrollLeft >= maxScroll - 5
  );
  next.classList.toggle(
   'is-enabled',
   track.scrollLeft < maxScroll - 5
  );
 };

 prev.addEventListener('click', () => {
  track.scrollBy({ left: -getSlideWidth(), behavior: 'smooth' });
 });

 next.addEventListener('click', () => {
  track.scrollBy({ left: getSlideWidth(), behavior: 'smooth' });
 });

 track.addEventListener('scroll', updateControls);
 window.addEventListener('resize', updateControls);

 // Keyboard support
 track.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') next.click();
  if (e.key === 'ArrowLeft') prev.click();
 });

 /* ===== Autoplay (motion-safe) ===== */
 let autoplayId = null;
 const AUTOPLAY_DELAY = 6000;

 const startAutoplay = () => {
  if (autoplayId) return;
  autoplayId = setInterval(() => next.click(), AUTOPLAY_DELAY);
 };

 const stopAutoplay = () => {
  clearInterval(autoplayId);
  autoplayId = null;
 };

 if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  startAutoplay();
  track.addEventListener('mouseenter', stopAutoplay);
  track.addEventListener('mouseleave', startAutoplay);
 }

 updateControls();
});

const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.classList.add('is-sticky');
  } else {
    header.classList.remove('is-sticky');
  }
});