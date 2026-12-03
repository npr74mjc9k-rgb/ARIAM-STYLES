// ARIAM STYLES - MOBILE MENU

const menuToggle = document.getElementById('menu-toggle');
const navigation = document.getElementById('navigation');

if (menuToggle && navigation) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('active');

    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
  });

  navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navigation.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
    });
  });
}

// ARIAM STYLES - SCROLL REVEAL

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js-enabled');

  const revealElements = document.querySelectorAll(
    '.intro, .collection, .fashion-editorial, .african-story, .contact'
  );

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(element => {
    element.classList.add('reveal');
    revealObserver.observe(element);
  });
}
// ARIAM STYLES - PRELOADER

const preloader = document.getElementById('preloader');

function hidePreloader() {
  if (!preloader) return;

  preloader.classList.add('hide');
}

if (document.readyState === 'complete') {
  setTimeout(hidePreloader, 800);
} else {
  window.addEventListener('load', () => {
    setTimeout(hidePreloader, 800);
  }, { once: true });
}

// Safety fallback
setTimeout(hidePreloader, 8000);
// ARIAM STYLES - HERO SLIDER

const heroImage = document.querySelector('.hero-image');
const sliderDots = document.querySelectorAll('.hero-indicators button');

const heroImages = [
  'images/hero-1.jpg',
  'images/hero-2.jpg',
  'images/hero-3.jpg'
];

let currentSlide = 0;
let slideTimer;

function showSlide(index) {
  if (!heroImage) return;

  heroImage.style.backgroundImage = `linear-gradient(to right, rgba(33, 26, 22, 0.35), rgba(33, 26, 22, 0.05)), url("${heroImages[index]}")`;

  sliderDots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });

  currentSlide = index;
}

function startSlider() {
  clearInterval(slideTimer);

  slideTimer = setInterval(() => {
    const nextSlide = (currentSlide + 1) % heroImages.length;
    showSlide(nextSlide);
  }, 8000);
}

sliderDots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    showSlide(index);
    startSlider();
  });
});

showSlide(0);
startSlider();