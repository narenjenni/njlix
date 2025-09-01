// NJLIX slider & UI interactions
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (menuBtn) menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));

// Slider
(function () {
  const slider = document.getElementById('slider');
  if (!slider) return;

  const track = slider.querySelector('.absolute.inset-0.flex');
  const slides = Array.from(track.children);
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsWrap = document.getElementById('dots');

  let index = 0;
  let timer = null;
  let startX = 0;
  let deltaX = 0;
  const interval = 5000; // 5 detik

  // create dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'w-2.5 h-2.5 rounded-full bg-white/50 hover:bg-white';
    dot.setAttribute('aria-label', 'slide ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function update() {
    track.style.transform = `translateX(-${index * 100}%)`;
    Array.from(dotsWrap.children).forEach((d, i) => {
      d.style.opacity = i === index ? '1' : '0.6';
      d.style.transform = i === index ? 'scale(1.1)' : 'scale(1)';
      d.classList.toggle('bg-white', i === index);
      d.classList.toggle('bg-white/50', i !== index);
    });
  }

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    update();
    restart();
  }

  function next() { goTo(index + 1); }
  function prev() { goTo(index - 1); }

  function start() { timer = setInterval(next, interval); }
  function stop() { if (timer) clearInterval(timer); }
  function restart() { stop(); start(); }

  // touch swipe
  track.addEventListener('touchstart', (e) => {
    stop();
    startX = e.touches[0].clientX;
    deltaX = 0;
  }, {passive:true});

  track.addEventListener('touchmove', (e) => {
    deltaX = e.touches[0].clientX - startX;
  }, {passive:true});

  track.addEventListener('touchend', () => {
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) next(); else prev();
    } else {
      start(); // resume if no swipe
    }
  });

  // pause on hover (desktop)
  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);

  // buttons
  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  // init
  update();
  start();
})();