/* ============================================================== */
/* CUSTOMIZATION GUIDE                                            */
/*                                                               */
/* PASSWORD:     Change 'love' below                             */
/* START DATE:   Change LOVE_START_DATE below                   */
/* PHOTO DATA:   Edit PHOTOS array (20 placeholders)             */
/* MUSIC:        Replace assets/music/background.mp3             */
/* ============================================================== */

'use strict';

// iOS Web Audio context resume helper
document.addEventListener('touchstart', function resumeAudio() {
  if (window.AudioContext || window.webkitAudioContext) {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
  }
}, { once: true });

// ==============================================================
// GSAP REGISTRATION
// ==============================================================
gsap.registerPlugin(ScrollTrigger);

// ==============================================================
// DOM REFERENCES
// ==============================================================
const $ = (id) => document.getElementById(id);
const qs = (sel, ctx) => (ctx || document).querySelector(sel);
const qsa = (sel, ctx) => (ctx || document).querySelectorAll(sel);

// Sections
const loadingScreen = $('loading-screen');
const preloaderStory = $('preloader-story');
const passwordScreen = $('password-screen');
const romanticIntro = $('romantic-intro');
const timerSection = $('timer-section');
const photoStory = $('photo-story');
const videoStory = $('video-story');
const reasonsSection = $('reasons-section');
const loveLetter = $('love-letter');
const memories = $('memories');
const memoryCounters = $('memory-counters');
const secretMessageSection = $('secret-message');
const finalSurprise = $('final-surprise');

// Loading
const loadingLine1 = $('loading-line-1');
const loadingLine2 = $('loading-line-2');
const loadingProgress = $('loading-progress');
const loadingBar = $('loading-bar');

// Password
const passwordCard = $('password-card');
const passwordInput = $('password-input');
const passwordBtn = $('password-btn');
const passwordError = $('password-error');

// Timer
const timerDays = $('timer-days');
const timerHours = $('timer-hours');
const timerMinutes = $('timer-minutes');
const timerSeconds = $('timer-seconds');

// Photo Story
const photoImage = $('photo-image');
const photoKbImg = $('photo-kb-img');
const photoBlurBg = $('photo-blur-bg');
const photoCaptionText = $('photo-caption-text');
const photoCaptionWrap = $('photo-caption-wrap');
const photoCurrentIndex = $('photo-current-index');
const photoTotalEl = $('photo-total');
const photoProgressFill = $('photo-progress-fill');
const photoParticlesCanvas = $('photo-particles-canvas');

// Love Letter
const letterTextDiv = $('letter-text');
const letterSource = $('letter-source');
const letterCard = $('letter-card');
const letterCursor = $('letter-typewriter-cursor');

// Final
const finalLine1 = $('final-line-1');
const finalLine2 = $('final-line-2');
const finalHeartContainer = $('final-heart-container');
const finalHeart = $('final-heart');
const finalMessage = $('final-message');
const replayBtn = $('replay-btn');

// Audio
const bgMusic = $('bg-music');
const nowPlayingLabel = $('music-now-playing');

// New Elements
const musicBtn = $('music-btn');
const musicIcon = $('music-icon');
const ambientCanvas = $('ambient-canvas');
const preloaderLines = [
  $('preloader-line-1'),
  $('preloader-line-2'),
  $('preloader-line-3'),
  $('preloader-line-4'),
];
const countersTitle = $('counters-title');
const counterNumbers = qsa('.counter-number');
const secretTrigger = $('secret-trigger');
const secretLock = $('secret-lock');
const secretModal = $('secret-modal');
const secretModalOverlay = $('secret-modal-overlay');
const secretClose = $('secret-close');
const secretHint = $('secret-hint');
const extendedDarkOverlay = $('extended-dark-overlay');
const extendedLine1 = $('extended-line-1');
const extendedLine2 = $('extended-line-2');
const extendedHeartContainer = $('extended-heart-container');
const extendedHeart = $('extended-heart');
const extendedFinal = $('extended-final');
const extendedBirthday = $('extended-birthday');

// Canvases
const starsCanvas = $('stars-canvas');
const passwordStars = $('password-stars');
const introParticles = $('intro-particles');
const timerParticles = $('timer-particles');
const letterParticles = $('letter-particles');
const fireworksCanvas = $('fireworks-canvas');
const confettiCanvas = $('confetti-canvas');
const shootingStarsCanvas = $('shooting-stars-canvas');

// ==============================================================
// STATE
// ==============================================================
let currentPhotoIndex = 0;
let isTransitioning = false;
let timerInterval = null;
let musicStarted = false;
let confettiAnimId = null;
let fireworksAnimId = null;
let shootingStarsAnimId = null;

// ==============================================================
// CANVAS HELPERS
// ==============================================================
function resizeCanvas(canvas) {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

// ==============================================================
// STARS GENERATOR (improved with GSAP)
// ==============================================================
function createStars(canvas, count = 150) {
  if (!canvas) return [];
  resizeCanvas(canvas);
  const ctx = canvas.getContext('2d');
  const stars = [];

  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2.5 + 0.5,
      baseOpacity: Math.random() * 0.6 + 0.2,
      opacity: Math.random(),
      speed: Math.random() * 0.02 + 0.005,
      direction: Math.random() > 0.5 ? 1 : -1,
    });
  }

  function animate() {
    if (!canvas || !canvas.isConnected) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach((star) => {
      star.opacity += star.speed * star.direction;
      if (star.opacity > star.baseOpacity || star.opacity < 0.05) star.direction *= -1;

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
      ctx.fill();

      if (star.size > 1.8) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * 0.08})`;
        ctx.fill();
      }
    });

    requestAnimationFrame(animate);
  }

  animate();
  window.addEventListener('resize', () => resizeCanvas(canvas));
  return stars;
}

// ==============================================================
// FLOATING HEARTS GENERATOR
// ==============================================================
function createFloatingHeart(container) {
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.textContent = '❤️';
  heart.style.left = Math.random() * 100 + '%';
  heart.style.bottom = '-20px';
  heart.style.fontSize = (Math.random() * 1.2 + 0.6) + 'rem';
  heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
  heart.style.animationDelay = Math.random() * 2 + 's';
  (container || document.body).appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}

function startHeartsLoop(container, interval = 600) {
  return setInterval(() => createFloatingHeart(container), interval);
}

// ==============================================================
// AMBIENT BACKGROUND (persistent floating particles)
// ==============================================================
let ambientAnimId = null;

function initAmbientParticles() {
  if (!ambientCanvas) return;
  ambientCanvas.width = window.innerWidth;
  ambientCanvas.height = window.innerHeight;
  const ctx = ambientCanvas.getContext('2d');
  ambientCanvas.style.pointerEvents = 'none';

  const particles = [];
  const types = ['star', 'tinyHeart', 'glow'];

  // Create particles
  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * ambientCanvas.width,
      y: Math.random() * ambientCanvas.height,
      size: Math.random() * 2 + 0.5,
      type: types[Math.floor(Math.random() * types.length)],
      opacity: Math.random() * 0.4 + 0.1,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
      hue: Math.random() > 0.5 ? 340 : 45, // pink or gold
    });
  }

  function animate() {
    if (!ambientCanvas || !ambientCanvas.isConnected) { ambientAnimId = null; return; }
    ctx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);

    particles.forEach((p) => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.twinklePhase += p.twinkleSpeed;
      const twinkle = 0.3 + Math.sin(p.twinklePhase) * 0.3;
      const alpha = p.opacity * twinkle;

      // Wrap around
      if (p.x < -10) p.x = ambientCanvas.width + 10;
      if (p.x > ambientCanvas.width + 10) p.x = -10;
      if (p.y < -10) p.y = ambientCanvas.height + 10;
      if (p.y > ambientCanvas.height + 10) p.y = -10;

      if (p.type === 'star') {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      } else if (p.type === 'tinyHeart') {
        ctx.font = `${p.size * 5}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = `rgba(255, 107, 157, ${alpha * 0.6})`;
        ctx.fillText('♥', p.x, p.y);
      } else {
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 6);
        gradient.addColorStop(0, `rgba(255, 107, 157, ${alpha * 0.3})`);
        gradient.addColorStop(1, `rgba(255, 107, 157, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 6, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    ambientAnimId = requestAnimationFrame(animate);
  }

  animate();
  window.addEventListener('resize', () => { if (ambientCanvas) { ambientCanvas.width = window.innerWidth; ambientCanvas.height = window.innerHeight; } });
}

// ==============================================================
// SECTION TRANSITIONS
// ==============================================================
function showSection(section) {
  if (!section) return;
  section.classList.remove('hidden');
  void section.offsetWidth;
}

function hideSection(section) {
  if (!section) return;
  section.classList.add('hidden');
}

function transitionTo(from, to, duration = 600) {
  if (from) {
    gsap.to(from, { opacity: 0, duration: duration / 1000, ease: 'power3.inOut', onComplete: () => hideSection(from) });
  }
  if (to) {
    showSection(to);
    gsap.fromTo(to, { opacity: 0 }, { opacity: 1, duration: duration / 1000, ease: 'power3.inOut' });
  }
}

// ==============================================================
// 1. LOADING SCREEN SEQUENCE (GSAP)
// ==============================================================
function runLoadingSequence() {
  const tl = gsap.timeline({
    onComplete: () => {
      setTimeout(() => {
        transitionTo(loadingScreen, preloaderStory, 600);
        runPreloaderStory();
      }, 400);
    }
  });

  // Animate loading line 1
  tl.to(loadingLine1, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }, 0.6)
    // Animate loading line 2
    .to(loadingLine2, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, 2.2)
    // Show progress bar
    .to(loadingProgress, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 2.8);
}

// ==============================================================
// PRELOADER STORY (cinematic text reveal)
// ==============================================================
function runPreloaderStory() {
  createPreloaderStars();
  const preloaderGlow = $('preloader-glow');

  const tl = gsap.timeline({
    onComplete: () => {
      setTimeout(() => {
        transitionTo(preloaderStory, passwordScreen, 600);
        createStars(passwordStars, 100);
        setTimeout(() => passwordInput.focus(), 800);
      }, 600);
    }
  });

  // Show glow
  tl.to(preloaderGlow, { opacity: 0.6, duration: 0.8, ease: 'power2.out' }, 0.2)
    // Line 1
    .to(preloaderLines[0], { opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.8)
    .to({}, { duration: 1.2 })
    // Fade line 1, show line 2
    .to(preloaderLines[0], { opacity: 0, duration: 0.4, ease: 'power2.in' })
    .call(() => { preloaderLines[0].classList.add('hidden'); preloaderLines[1].classList.remove('hidden'); })
    .to(preloaderLines[1], { opacity: 1, duration: 0.8, ease: 'power2.out' }, '+=0.1')
    .to({}, { duration: 1.2 })
    // Fade line 2, show line 3
    .to(preloaderLines[1], { opacity: 0, duration: 0.4, ease: 'power2.in' })
    .call(() => { preloaderLines[1].classList.add('hidden'); preloaderLines[2].classList.remove('hidden'); })
    .to(preloaderLines[2], { opacity: 1, duration: 0.8, ease: 'power2.out' }, '+=0.1')
    .to({}, { duration: 1.2 })
    // Fade line 3, show line 4
    .to(preloaderLines[2], { opacity: 0, duration: 0.4, ease: 'power2.in' })
    .call(() => { preloaderLines[2].classList.add('hidden'); preloaderLines[3].classList.remove('hidden'); })
    .to(preloaderLines[3], { opacity: 1, duration: 0.8, ease: 'power2.out' }, '+=0.1')
    .to({}, { duration: 1.8 })
    // Fade everything
    .to(preloaderLines[3], { opacity: 0, duration: 0.5, ease: 'power2.in' }, '-=0.3')
    .to(preloaderGlow, { opacity: 0, duration: 0.5, ease: 'power2.in' }, '-=0.3');
}

function createPreloaderStars() {
  const canvas = $('preloader-stars');
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  const stars = [];

  for (let i = 0; i < 200; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random(),
      speed: Math.random() * 0.015 + 0.003,
      direction: Math.random() > 0.5 ? 1 : -1,
    });
  }

  function animate() {
    if (!canvas || !canvas.isConnected) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach((star) => {
      star.opacity += star.speed * star.direction;
      if (star.opacity > 0.8 || star.opacity < 0.05) star.direction *= -1;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// ==============================================================
// 2. PASSWORD SCREEN (GSAP)
// ==============================================================
/* ============================================================== */
/* CUSTOMIZE: Change the password below                           */
/* ============================================================== */
const SECRET_PASSWORD = 'love';

function animatePasswordIn() {
  gsap.fromTo(passwordCard,
    { opacity: 0, y: 40, scale: 0.95 },
    { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power4.out', delay: 0.3 }
  );
  gsap.to(passwordCard, {
    boxShadow: '0 0 60px rgba(255, 107, 157, 0.08)',
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
}

function validatePassword() {
  const input = passwordInput.value.trim().toLowerCase();
  if (input === SECRET_PASSWORD) {
    onCorrectPassword();
  } else {
    // GSAP shake
    gsap.fromTo(passwordCard,
      { x: 0 },
      { x: 10, duration: 0.06, repeat: 5, yoyo: true, ease: 'power2.inOut',
        onComplete: () => { gsap.set(passwordCard, { x: 0 }); }
      }
    );
    passwordCard.style.borderColor = 'var(--pink-2)';
    passwordError.classList.remove('hidden');
    gsap.fromTo(passwordError,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
    );
    passwordInput.value = '';
    passwordInput.focus();
    setTimeout(() => { passwordCard.style.borderColor = ''; }, 600);
  }
}

function onCorrectPassword() {
  const flash = document.createElement('div');
  flash.id = 'flash-overlay';
  document.body.appendChild(flash);

  if (!musicStarted && bgMusic) {
    bgMusic.volume = 0;
    bgMusic.play().then(() => {
      musicStarted = true;
      musicBtn.classList.add('playing');
      nowPlayingLabel.classList.remove('hidden');
      gsap.to(bgMusic, { volume: 0.7, duration: 2, ease: 'power2.out' });
      console.log('[Music] Playback started, fading volume in');
    }).catch((err) => {
      console.warn('[Music] Autoplay blocked on password submit:', err.message);
      musicStarted = false;
    });
  }
  musicBtn.classList.remove('hidden');

  gsap.to(flash, {
    opacity: 1,
    duration: 0.4,
    ease: 'power2.out',
    onComplete: () => {
      gsap.to(flash, {
        opacity: 0,
        duration: 0.6,
        delay: 0.1,
        ease: 'power2.in',
        onComplete: () => {
          flash.remove();
          hideSection(passwordScreen);
          showSection(romanticIntro);
          runRomanticIntro();
          createStars(introParticles, 100);
          initAmbientParticles();
        }
      });
    }
  });
}

passwordInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') validatePassword();
});
passwordBtn.addEventListener('click', validatePassword);

// ==============================================================
// MUSIC SYSTEM
// ==============================================================
function initMusicSystem() {
  if (!bgMusic) {
    console.error('[Music] Audio element #bg-music not found in DOM');
    return;
  }

  const src = bgMusic.querySelector('source')?.src || bgMusic.currentSrc || '(none)';
  console.log('[Music] Audio element found, source:', src);

  bgMusic.addEventListener('error', () => {
    const err = bgMusic.error;
    if (!err) return;
    const codes = { 1: 'ABORTED', 2: 'NETWORK', 3: 'DECODE', 4: 'SRC_NOT_SUPPORTED' };
    console.error('[Music] Error:', codes[err.code] || err.code, err.message || '');
  });

  bgMusic.addEventListener('canplay', () => console.log('[Music] Ready to play'));
  bgMusic.addEventListener('loadeddata', () => console.log('[Music] Data loaded'));
  bgMusic.addEventListener('ended', () => console.log('[Music] Track ended, looping'));
}

function tryPlayMusic(retryOnInteraction = true) {
  if (!bgMusic) return Promise.reject();
  if (!bgMusic.paused) return Promise.resolve();

  console.log('[Music] Attempting playback...');
  return bgMusic.play().then(() => {
    musicStarted = true;
    musicBtn.classList.add('playing');
    nowPlayingLabel.classList.remove('hidden');
    console.log('[Music] Playback success');
  }).catch((err) => {
    console.warn('[Music] Playback blocked:', err.name, err.message);
    musicStarted = false;
    musicBtn.classList.remove('playing');
    nowPlayingLabel.classList.add('hidden');
    if (retryOnInteraction) {
      console.log('[Music] Will retry on first user interaction');
      const resumeOnInteraction = () => {
        tryPlayMusic(false).then(() => {
          document.removeEventListener('click', resumeOnInteraction);
          document.removeEventListener('touchstart', resumeOnInteraction);
          document.removeEventListener('keydown', resumeOnInteraction);
        }).catch(() => {});
      };
      document.addEventListener('click', resumeOnInteraction, { once: true });
      document.addEventListener('touchstart', resumeOnInteraction, { once: true });
      document.addEventListener('keydown', resumeOnInteraction, { once: true });
    }
  });
}

// Music button toggle
musicBtn.addEventListener('click', () => {
  if (!bgMusic) return;
  if (bgMusic.paused) {
    tryPlayMusic(false);
  } else {
    bgMusic.pause();
    musicBtn.classList.remove('playing');
    nowPlayingLabel.classList.add('hidden');
    console.log('[Music] Paused');
  }
});

// Show music button hint on first interaction
document.addEventListener('click', () => {
  if (!musicStarted && !passwordScreen.classList.contains('hidden')) {
    musicBtn.classList.remove('hidden');
    gsap.fromTo(musicBtn, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' });
  }
}, { once: true });

// ==============================================================
// 3. ROMANTIC INTRO (GSAP)
// ==============================================================
function runRomanticIntro() {
  const introLine1 = qs('#intro-line-1', romanticIntro);
  const introLine2 = qs('#intro-line-2', romanticIntro);

  const tl = gsap.timeline({
    onComplete: () => {
      hideSection(romanticIntro);
      showSection(timerSection);
      startTimer();
      createStars(timerParticles, 80);
    }
  });

  tl.to(introLine1, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }, 0.8)
    .to(introLine2, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }, 3.2)
    .to({}, { duration: 2 })
    .to([introLine1, introLine2], { opacity: 0, y: -20, duration: 0.8, ease: 'power2.in' }, '+=0.5');
}

// ==============================================================
// 4. LOVE TIMER (GSAP counter animation)
// ==============================================================
/* ============================================================== */
/* CUSTOMIZE: Change the start date below                         */
/* ============================================================== */
const LOVE_START_DATE = new Date('2025-10-14T00:00:00');

function startTimer() {
  // Animate timer in
  gsap.fromTo('#timer-container',
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 1.5, ease: 'power4.out' }
  );

  // Stagger animate timer glasses
  gsap.fromTo('.timer-glass',
    { opacity: 0, y: 30, scale: 0.9 },
    { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.15, ease: 'back.out(1.7)', delay: 0.5 }
  );

  function updateTimer() {
    const now = new Date();
    const diff = now - LOVE_START_DATE;
    if (diff <= 0) return;

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    timerDays.textContent = String(days).padStart(2, '0');
    timerHours.textContent = String(hours).padStart(2, '0');
    timerMinutes.textContent = String(minutes).padStart(2, '0');
    timerSeconds.textContent = String(seconds).padStart(2, '0');
  }

  updateTimer();
  timerInterval = setInterval(updateTimer, 1000);

  addScrollIndicator(timerSection, 'اسحب لترى قصتنا');
}

// ==============================================================
// SCROLL INDICATOR
// ==============================================================
function addScrollIndicator(parent, text) {
  const indicator = document.createElement('div');
  indicator.className = 'scroll-indicator';
  indicator.innerHTML = `${text} <span></span>`;
  gsap.set(indicator, { opacity: 0 });
  parent.appendChild(indicator);
  gsap.to(indicator, { opacity: 1, duration: 1.5, delay: 1, ease: 'power2.out' });
}

// ==============================================================
// 5. CINEMATIC PHOTO GALLERY (Apple Keynote-style)
// ==============================================================
/* ============================================================== */
/* CUSTOMIZE: Edit captions below (21 images from assets/images/) */
/* ============================================================== */
const PHOTOS = [
  { src: 'assets/images/photo-01.jpg.jpeg', caption: 'اللحظة التي تغير فيها كل شيء ✨' },
  { src: 'assets/images/photo-02.jpg.jpeg', caption: 'ابتسامتك التي سرقت قلبي' },
  { src: 'assets/images/photo-03.jpg.jpeg', caption: 'أول مغامرة لنا معاً' },
  { src: 'assets/images/photo-04.jpg.jpeg', caption: 'نرقص تحت النجوم' },
  { src: 'assets/images/photo-05.jpg.jpeg', caption: 'يوم مثالي معك' },
  { src: 'assets/images/photo-06.jpg.jpeg', caption: 'ضحكنا حتى بكينا' },
  { src: 'assets/images/photo-07.jpg.jpeg', caption: 'قبلات الغروب والوعود' },
  { src: 'assets/images/photo-08.jpg.jpeg', caption: 'نستكشف العالم يدا بيد' },
  { src: 'assets/images/photo-09.jpg.jpeg', caption: 'أنتِ تجعلين كل شيء جميلاً' },
  { src: 'assets/images/photo-10.jpg.jpeg', caption: 'لحظة محفورة في الزمن' },
  { src: 'assets/images/photo-11.jpg.jpeg', caption: 'مكاننا المفضل في العالم' },
  { src: 'assets/images/photo-12.jpg.jpeg', caption: 'أيام المطر والأحضان الدافئة' },
  { src: 'assets/images/photo-13.jpg.jpeg', caption: 'نحتفل بنا، دائماً' },
  { src: 'assets/images/photo-14.jpg.jpeg', caption: 'كل نظرة تحكي قصة' },
  { src: 'assets/images/photo-15.jpg.jpeg', caption: 'نبني الأحلام معاً' },
  { src: 'assets/images/photo-16.jpg.jpeg', caption: 'حب حياتي' },
  { src: 'assets/images/photo-17.jpg.jpeg', caption: 'فصل جميل آخر معك' },
  { src: 'assets/images/photo-18.jpg.jpeg', caption: 'حبك ينير عالمي' },
  { src: 'assets/images/photo-19.jpg.jpeg', caption: 'الأبد ليس كافياً معك' },
  { src: 'assets/images/photo-20.jpg.jpeg', caption: 'لنا، وإلى الأبد ❤️' },
  { src: 'assets/images/photo-21.jpg.jpeg', caption: 'وقصتنا تستمر... ❤️' },
];

const CAPTION_POSITIONS = ['caption-tl', 'caption-tr', 'caption-bl', 'caption-br', 'caption-cc'];
let lastCaptionPos = -1;
let progressAnim = null;
let photoPinST = null;
const PHOTO_DURATION = 5; // seconds per photo auto-advance
const ENDING_DURATION = 3.5; // seconds for emotional ending animation

function extractDominantColor(imgSrc, callback) {
  const img = new Image();
  img.crossOrigin = 'Anonymous';
  img.onload = function() {
    const c = document.createElement('canvas');
    c.width = 50; c.height = 50;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0, 50, 50);
    const d = ctx.getImageData(0, 0, 50, 50).data;
    let r = 0, g = 0, b = 0, count = 0;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i+3] < 128) continue;
      r += d[i]; g += d[i+1]; b += d[i+2]; count++;
    }
    callback({ r: r/count, g: g/count, b: b/count });
  };
  img.onerror = () => callback({ r: 255, g: 107, b: 157 });
  img.src = imgSrc;
}

// Preload all images before gallery starts
function preloadAllImages() {
  return Promise.all(PHOTOS.map((p, i) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        extractDominantColor(p.src, (color) => { PHOTO_COLORS[i] = color; });
        resolve();
      };
      img.onerror = () => {
        PHOTO_COLORS[i] = { r: 255, g: 107, b: 157 };
        resolve();
      };
      img.src = p.src;
    });
  }));
}

function getRandomCaptionPosition() {
  let pos;
  do {
    pos = Math.floor(Math.random() * CAPTION_POSITIONS.length);
  } while (pos === lastCaptionPos && CAPTION_POSITIONS.length > 1);
  lastCaptionPos = pos;
  return CAPTION_POSITIONS[pos];
}

function initPhotoStory() {
  photoTotalEl.textContent = PHOTOS.length;

  // GPU acceleration hints for animated elements
  const dynBg = $('photo-dynamic-gradient');
  if (dynBg) dynBg.style.willChange = 'opacity, background-image';
  const captionWrap = $('photo-caption-wrap');
  if (captionWrap) captionWrap.style.willChange = 'opacity, transform';
  const blurBg = $('photo-blur-bg');
  if (blurBg) blurBg.style.willChange = 'opacity, background-image';

  // Preload all images first, then show first photo
  preloadAllImages().then(() => {
    // Show first photo without animation
    currentPhotoIndex = 0;
    photoImage.src = PHOTOS[0].src;
    photoImage.onerror = function() {
      this.style.background = 'linear-gradient(135deg, #1a1a2e, #16213e)';
      this.style.objectFit = 'contain';
    };
    photoImage.alt = PHOTOS[0].caption;

    // Ken Burns layer
    photoKbImg.src = PHOTOS[0].src;
    photoKbImg.onerror = function() {
      this.style.background = 'linear-gradient(135deg, #1a1a2e, #16213e)';
      this.style.objectFit = 'cover';
    };

    // Fade in first image
    gsap.to(photoImage, { opacity: 1, duration: 1.2, ease: 'power3.out' });
    gsap.to(photoKbImg, { opacity: 1, duration: 1.5, ease: 'power2.out' });

    // Show caption
    showCaption(0);

    // Start blur background
    photoBlurBg.style.backgroundImage = `url(${PHOTOS[0].src})`;
    gsap.to(photoBlurBg, { opacity: 1, duration: 1.5, ease: 'power2.out' });

    // Update counter
    photoCurrentIndex.textContent = 1;

    // Init particles
    initPhotoParticles();

    // Init film grain
    initFilmGrain();

    // Start progress bar
    startProgressBar();

    // Start auto-advance
    startAutoPlay();

    // Dynamic pin distance: uses photo count, duration, and viewport height
    if (photoPinST) { photoPinST.kill(); photoPinST = null; }
    const scrollPerPhoto = 0.5; // viewports per photo
    const scrollForEnding = 0.5; // viewports for ending sequence
    const totalViewports = PHOTOS.length * scrollPerPhoto + scrollForEnding;
    const pinEndPercent = Math.round(totalViewports * 100);
    photoPinST = ScrollTrigger.create({
      trigger: '#photo-story',
      start: 'top top',
      end: '+=' + pinEndPercent + '%',
      pin: true,
      anticipatePin: 1,
      pinSpacing: false,
    });
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (photoStory.classList.contains('hidden')) return;
    if (e.key === 'ArrowLeft') { stopAutoPlay(); navigatePhoto(-1); setTimeout(startAutoPlay, 500); }
    if (e.key === 'ArrowRight') { stopAutoPlay(); navigatePhoto(1); setTimeout(startAutoPlay, 500); }
  });

  // Touch/swipe (passive for scroll performance)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchActive = false;
  photoStory.addEventListener('touchstart', (e) => {
    touchActive = true;
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
    stopAutoPlay();
  }, { passive: true });
  photoStory.addEventListener('touchend', (e) => {
    if (!touchActive) return;
    touchActive = false;
    const dx = touchStartX - e.changedTouches[0].screenX;
    const dy = touchStartY - e.changedTouches[0].screenY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
      navigatePhoto(dx > 0 ? 1 : -1);
    }
    setTimeout(startAutoPlay, 500);
  }, { passive: true });

  // Mouse wheel (horizontal)
  photoStory.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      stopAutoPlay();
      navigatePhoto(e.deltaX > 0 ? 1 : -1);
      setTimeout(startAutoPlay, 500);
    }
  }, { passive: false });

  addScrollIndicator(photoStory, 'أسباب حبي لك');
}

function showCaption(index) {
  const photo = PHOTOS[index];
  const posClass = getRandomCaptionPosition();

  CAPTION_POSITIONS.forEach(c => photoCaptionWrap.classList.remove(c));
  photoCaptionWrap.classList.add(posClass);

  // Word-by-word caption
  const words = photo.caption.split(' ');
  photoCaptionText.innerHTML = words.map(w => `<span class="caption-word">${w}</span>`).join(' ');

  // Update memory date
  const dateEl = $('photo-memory-date');
  if (dateEl && PHOTO_DATES[index]) {
    dateEl.textContent = PHOTO_DATES[index];
    gsap.set(dateEl, { opacity: 0 });
  }

  gsap.killTweensOf(photoCaptionWrap);
  gsap.set(photoCaptionWrap, { opacity: 0, y: 20 });
  gsap.to(photoCaptionWrap, {
    opacity: 1, y: 0, duration: 0.8, delay: 0.3,
    ease: 'power4.out',
    onStart: () => {
      gsap.fromTo('.caption-word',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.04, ease: 'power2.out' }
      );
      if (dateEl && PHOTO_DATES[index]) {
        gsap.to(dateEl, { opacity: 0.8, duration: 0.6, delay: 0.3 });
      }
    }
  });
}

function navigatePhoto(direction) {
  if (isTransitioning) return;
  const newIndex = currentPhotoIndex + direction;
  if (newIndex < 0 || newIndex >= PHOTOS.length) return;
  stopProgressBar();
  showPhoto(newIndex);
}

function showPhoto(index) {
  if (isTransitioning) return;
  isTransitioning = true;
  currentPhotoIndex = index;

  const photo = PHOTOS[index];

  gsap.killTweensOf([photoImage, photoKbImg, photoBlurBg, photoCaptionWrap, photoProgressFill]);

  // Dynamic gradient update
  const dynBg = $('photo-dynamic-gradient');
  if (dynBg && PHOTO_COLORS[index]) {
    const c = PHOTO_COLORS[index];
    gsap.to(dynBg, {
      opacity: 0, duration: 0.3, onComplete: () => {
        dynBg.style.background = `radial-gradient(ellipse at center, rgba(${Math.round(c.r)},${Math.round(c.g)},${Math.round(c.b)},0.35) 0%, transparent 70%)`;
        gsap.to(dynBg, { opacity: 0.35, duration: 0.8 });
      }
    });
  }

  // Fade out current elements
  gsap.to(photoImage, { opacity: 0, duration: 0.4, ease: 'power3.inOut' });
  gsap.to(photoKbImg, { opacity: 0, duration: 0.4, ease: 'power3.inOut' });
  gsap.to(photoCaptionWrap, { opacity: 0, y: -15, duration: 0.3, ease: 'power2.in' });

  setTimeout(() => {
    photoImage.src = photo.src;
    photoImage.alt = photo.caption;
    photoImage.onerror = function() {
      this.style.background = 'linear-gradient(135deg, #1a1a2e, #16213e)';
      this.style.objectFit = 'contain';
    };

    photoKbImg.src = photo.src;
    photoKbImg.onerror = function() {
      this.style.background = 'linear-gradient(135deg, #1a1a2e, #16213e)';
      this.style.objectFit = 'cover';
    };

    photoBlurBg.style.backgroundImage = `url(${photo.src})`;
    photoCurrentIndex.textContent = index + 1;

    // Music-synced zoom: zoom in, pause, settle
    gsap.fromTo(photoImage,
      { opacity: 0, scale: 1.08 },
      { opacity: 1, scale: 1, duration: 1.2, ease: 'power4.out' }
    );

    photoKbImg.style.animation = 'none';
    void photoKbImg.offsetWidth;
    gsap.to(photoKbImg, {
      opacity: 1, duration: 1.2, ease: 'power3.out',
      onComplete: () => {
        photoKbImg.style.animation = 'kenBurns 12s ease-in-out infinite alternate';
      }
    });

    gsap.to(photoBlurBg, { opacity: 1, duration: 1.5, ease: 'power3.inOut' });

    showCaption(index);
    if (index === PHOTOS.length - 1) {
      gsap.set(photoProgressFill, { width: '0%' });
      showPhotoEnding();
    } else {
      startProgressBar();
    }
    isTransitioning = false;
  }, 450);
}

// ---- PROGRESS BAR (5 second cycle) ----
function startProgressBar() {
  stopProgressBar();
  gsap.set(photoProgressFill, { width: '0%' });
  progressAnim = gsap.to(photoProgressFill, {
    width: '100%',
    duration: 5,
    ease: 'none',
    onComplete: () => {
      if (isTransitioning) return;
      if (currentPhotoIndex === PHOTOS.length - 1) {
        showPhotoEnding();
        return;
      }
      const next = currentPhotoIndex + 1;
      showPhoto(next);
    }
  });
}

function stopProgressBar() {
  if (progressAnim) { progressAnim.kill(); progressAnim = null; }
}

// ---- AUTO-PLAY ----
function startAutoPlay() {
  // Auto-play is handled by startProgressBar's onComplete
}

function stopAutoPlay() {
  stopProgressBar();
}

// ---- PHOTO PARTICLES (floating hearts + sparkles) ----
let photoParticlesId = null;

function initPhotoParticles() {
  if (!photoParticlesCanvas) return;
  photoParticlesCanvas.width = window.innerWidth;
  photoParticlesCanvas.height = window.innerHeight;
  const ctx = photoParticlesCanvas.getContext('2d');
  const isMobile = window.innerWidth < 768;
  const particleCount = isMobile ? 20 : 40;
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * photoParticlesCanvas.width,
      y: Math.random() * photoParticlesCanvas.height,
      size: Math.random() * 4 + 2,
      type: Math.random() > 0.5 ? 'heart' : 'sparkle',
      opacity: Math.random() * 0.4 + 0.1,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: -Math.random() * 0.3 - 0.1,
      phase: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.02 + 0.005,
    });
  }

  let sectionHidden = false;

  function animate() {
    if (!photoParticlesCanvas || !photoParticlesCanvas.isConnected) { photoParticlesId = null; return; }
    if (sectionHidden) { photoParticlesId = requestAnimationFrame(animate); return; }
    ctx.clearRect(0, 0, photoParticlesCanvas.width, photoParticlesCanvas.height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.speedX + Math.sin(p.phase) * 0.3;
      p.y += p.speedY;
      p.phase += p.pulseSpeed;
      const alpha = p.opacity * (0.5 + Math.sin(p.phase) * 0.5);

      if (p.y < -20) { p.y = photoParticlesCanvas.height + 20; p.x = Math.random() * photoParticlesCanvas.width; }
      if (p.x < -20) p.x = photoParticlesCanvas.width + 20;
      if (p.x > photoParticlesCanvas.width + 20) p.x = -20;

      ctx.save();

      if (p.type === 'heart') {
        ctx.font = `${p.size * 4}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = `rgba(255, 107, 157, ${alpha * 0.5})`;
        ctx.fillText('\u2665', p.x, p.y);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${alpha * 0.4})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${alpha * 0.08})`;
        ctx.fill();
      }

      ctx.restore();
    }

    photoParticlesId = requestAnimationFrame(animate);
  }

  // Pause particles when section is off-screen
  const visibilityObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { sectionHidden = !e.isIntersecting; });
  }, { threshold: 0 });
  visibilityObs.observe(photoParticlesCanvas);

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (photoParticlesCanvas) {
        photoParticlesCanvas.width = window.innerWidth;
        photoParticlesCanvas.height = window.innerHeight;
      }
    }, 150);
  }, { passive: true });

  animate();
}

// ---- PHOTO ENDING (emotional finale) ----
function showPhotoEnding() {
  stopProgressBar();
  const ending = $('photo-ending');
  const line1 = $('photo-ending-line-1');
  const line2 = $('photo-ending-line-2');
  if (!ending) return;

  ending.classList.remove('hidden');
  gsap.to(line1, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.3 });
  gsap.to(line2, {
    opacity: 1, y: 0, duration: 1.2, ease: 'power4.out', delay: 2,
    onComplete: () => {
      // Immediately unpin and release scroll space
      if (photoPinST) { photoPinST.kill(); photoPinST = null; }
      ScrollTrigger.refresh();
    }
  });
}

// ---- FILM GRAIN OVERLAY ----
let filmGrainId = null;

function initFilmGrain() {
  const canvas = $('photo-film-grain');
  if (!canvas) return;
  const scale = 0.5;
  canvas.width = Math.floor(window.innerWidth * scale);
  canvas.height = Math.floor(window.innerHeight * scale);
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
  const ctx = canvas.getContext('2d');
  let lastFrame = 0;

  function generate(time) {
    if (!canvas || !canvas.isConnected) { filmGrainId = null; return; }
    if (!grainVisible || time - lastFrame < 66) { filmGrainId = requestAnimationFrame(generate); return; }
    lastFrame = time;

    const w = canvas.width, h = canvas.height;
    const imageData = ctx.createImageData(w, h);
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      const v = Math.random() * 255;
      data[i] = v; data[i+1] = v; data[i+2] = v; data[i+3] = 8;
    }
    ctx.putImageData(imageData, 0, 0);
    filmGrainId = requestAnimationFrame(generate);
  }
  filmGrainId = requestAnimationFrame(generate);

  // Pause grain when off-screen
  let grainVisible = true;
  const grainObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { grainVisible = e.isIntersecting; });
  }, { threshold: 0 });
  grainObs.observe(canvas);

  let grainResizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(grainResizeTimer);
    grainResizeTimer = setTimeout(() => {
      if (canvas && canvas.isConnected) {
        canvas.width = Math.floor(window.innerWidth * scale);
        canvas.height = Math.floor(window.innerHeight * scale);
        canvas.style.width = window.innerWidth + 'px';
        canvas.style.height = window.innerHeight + 'px';
      }
    }, 200);
  }, { passive: true });
}

// ==============================================================
// 6. REASONS WHY I LOVE YOU (GSAP stagger reveal)
// ==============================================================
/* ============================================================== */
/* CUSTOMIZE: Edit memory dates for each photo below              */
/* ============================================================== */
const PHOTO_DATES = [
  'البداية',
  'أول موعد لنا',
  'أول مغامرة',
  'نرقص معاً',
  'يوم مثالي',
  'ضحك حتى البكاء',
  'وعود الغروب',
  'استكشاف العالم',
  'لحظات جميلة',
  'محفورة في الزمن',
  'مكاننا المفضل',
  'أحضان المطر',
  'نحتفل بنا',
  'نظرة حب',
  'نبني أحلاماً',
  'حب حياتي',
  'فصل آخر',
  'تنيرين عالمي',
  'للأبد معك',
  'لنا',
  'وقصتنا تستمر',
];

const PHOTO_COLORS = [];

/* ============================================================== */
/* CUSTOMIZE: Edit the reasons in the array below                 */
/* ============================================================== */
const REASONS = [
  'ابتسامتك تنير عالمي بأكمله',
  'ضحكتك تجعل كل شيء أفضل',
  'أنتِ دائماً تعرفين كيف تجعلينني أشعر بالتميز',
  'طيبتك تلهمني كل يوم',
  'الطريقة التي تنظرين بها إليّ بهذا الحب الكبير',
  'أنتِ تجعلين حتى اللحظات العادية ساحرة',
  'قوتك وشجاعتك تذهلاني بلا حدود',
  'أنتِ أعز أصدقائي وتوأم روحي',
  'اهتمامك بكل من حولك',
  'كل لحظة معك تشبه العودة إلى المنزل',
];

function initReasons() {
  const cardsContainer = $('reasons-cards');
  const endingEl = $('reasons-ending');

  REASONS.forEach((reason, i) => {
    const card = document.createElement('div');
    card.className = `reason-card ${i % 2 === 0 ? 'reason-left' : 'reason-right'}`;
    card.innerHTML = `
      <div class="reason-number">${String(i + 1).padStart(2, '0')}</div>
      <div class="reason-glass glass-card"><p class="reason-text">${reason}</p></div>
    `;
    cardsContainer.appendChild(card);
  });

  // Stagger reveal with GSAP
  gsap.fromTo('.reason-card',
    { opacity: 0, y: 60 },
    {
      opacity: 1, y: 0, duration: 0.8, stagger: 0.18,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '#reasons-section',
        start: 'top 70%',
        once: true,
        onComplete: () => {
          endingEl.classList.remove('hidden');
          gsap.fromTo(endingEl,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.5 }
          );
        }
      }
    }
  );
}

// ==============================================================
// CINEMATIC VIDEO STORY
// ==============================================================
function initVideoStory() {
  const video = document.getElementById('video-element');
  const wrapper = document.getElementById('video-wrapper');
  const introText = document.getElementById('video-intro-text');
  const section = document.getElementById('video-story');
  if (!video || !wrapper || !introText || !section) return;

  const videoPath = 'assets/videos/love-story.mp4';

  // Web Audio API boost for video loudness
  let videoAudioCtx = null;
  let videoGainNode = null;
  let videoBoostSetup = false;

  function setupVideoBoost(el) {
    if (videoBoostSetup) return;
    videoBoostSetup = true;
    try {
      videoAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
      videoGainNode = videoAudioCtx.createGain();
      videoGainNode.gain.value = 2.0;
      const src = videoAudioCtx.createMediaElementSource(el);
      src.connect(videoGainNode);
      videoGainNode.connect(videoAudioCtx.destination);
    } catch (e) {
      console.warn('Web Audio boost unavailable:', e.message);
      videoAudioCtx = null;
      videoGainNode = null;
    }
  }

  // Prepare video for max volume playback (call before AND after play())
  function prepareVideo() {
    video.muted = false;
    video.defaultMuted = false;
    video.volume = 1;
  }

  // Lazy load video source when section approaches viewport
  const loadObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        console.log('Video section entered');
        const source = document.createElement('source');
        source.src = videoPath;
        source.type = 'video/mp4';
        video.appendChild(source);
        video.load();
        loadObserver.disconnect();
      }
    });
  }, { rootMargin: '300px 0px' });
  loadObserver.observe(section);

  let videoVolumeReduced = false;

  async function tryPlayVideo() {
    console.log('Video play requested');
    prepareVideo();
    setupVideoBoost(video);
    try {
      if (videoAudioCtx && videoAudioCtx.state === 'suspended') {
        await videoAudioCtx.resume();
      }
      await video.play();
      prepareVideo();
      onVideoPlayStart();
    } catch (err) {
      console.error('Video autoplay failed:', err);
      const retryOnce = () => {
        prepareVideo();
        video.play().then(() => {
          prepareVideo();
          onVideoPlayStart();
        }).catch(retryErr => {
          console.error('Video retry failed:', retryErr);
        });
        document.removeEventListener('click', retryOnce);
        document.removeEventListener('touchstart', retryOnce);
        document.removeEventListener('keydown', retryOnce);
      };
      document.addEventListener('click', retryOnce, { once: true });
      document.addEventListener('touchstart', retryOnce, { once: true });
      document.addEventListener('keydown', retryOnce, { once: true });
    }
  }

  function onVideoPlayStart() {
    console.log('Video started');
    console.log('Video volume: 1');
    console.log('Video muted: false');

    // Lower background music from 0.7 to 0.08 over 0.5s
    if (bgMusic && musicStarted && !bgMusic.paused) {
      gsap.to(bgMusic, { volume: 0.08, duration: 0.5, ease: 'power2.out' });
      console.log('Background music: 0.08');
      videoVolumeReduced = true;
    }
  }

  function restoreMusic() {
    if (videoVolumeReduced && bgMusic) {
      gsap.to(bgMusic, { volume: 0.7, duration: 1, ease: 'power2.out' });
      console.log('Background music restored: 0.7');
      videoVolumeReduced = false;
    }
  }

  // Handle video end
  video.addEventListener('ended', () => {
    console.log('Video ended');
    restoreMusic();
  });

  // Handle manual pause (if user clicks pause with controls)
  video.addEventListener('pause', () => {
    if (video.currentTime > 0 && !video.ended) {
      restoreMusic();
    }
  });

  // Handle user resuming after pause — re-lower music
  video.addEventListener('play', () => {
    if (bgMusic && musicStarted && !bgMusic.paused && videoVolumeReduced === false && video.currentTime > 0) {
      gsap.to(bgMusic, { volume: 0.08, duration: 0.5, ease: 'power2.out' });
      console.log('Background music: 0.08');
      videoVolumeReduced = true;
    }
  });

  // Start sequence when 70% of section is visible
  const playObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        playObserver.disconnect();

        // Ensure video starts hidden via GSAP (no CSS opacity interfering)
        gsap.set(video, { opacity: 0, scale: 0.95, y: 30 });
        gsap.set(introText, { opacity: 0, y: 30 });

        const tl = gsap.timeline();

        // 1. Text fades in
        tl.to(introText, {
          opacity: 1, y: 0, duration: 1.2, ease: 'power3.out'
        })
        // 2. Hold 2.5s then text fades out
        .to(introText, {
          opacity: 0, y: -20, duration: 0.8, ease: 'power2.in',
          onComplete: () => { introText.style.display = 'none'; }
        }, '+=2.5')
        // 3. Video fades in with scale + y (overlap by 0.3s)
        .to(video, {
          opacity: 1, scale: 1, y: 0, duration: 1.2, ease: 'power4.out',
          onStart: () => {
            console.log('Showing video');
            tryPlayVideo();
          }
        }, '-=0.3');
      }
    });
  }, { threshold: 0.7 });
  playObserver.observe(section);
}

// ==============================================================
// 7. LOVE LETTER (Typewriter with GSAP + paper effect)
// ==============================================================
let letterRevealed = false;
let originalVolume = 1;

function revealLoveLetter() {
  if (letterRevealed) return;
  letterRevealed = true;

  // Animate letter card entrance with paper effect
  gsap.fromTo(letterCard,
    { opacity: 0, y: 40, rotationX: 5, transformPerspective: 1000 },
    { opacity: 1, y: 0, rotationX: 0, duration: 1.2, ease: 'power4.out', delay: 0.3 }
  );

  // Lower music volume
  if (musicStarted && !bgMusic.paused) {
    originalVolume = 0.7;
    gsap.to(bgMusic, { volume: 0.3, duration: 2, ease: 'power2.out' });
  }

  const paragraphs = letterSource.querySelectorAll('p');
  letterTextDiv.innerHTML = '';

  // Create cursor
  letterCursor.style.display = 'block';

  let totalDuration = 0;
  paragraphs.forEach((p, index) => {
    const newP = document.createElement('p');
    newP.textContent = '';
    letterTextDiv.appendChild(newP);

    // GSAP typewriter effect
    const text = p.textContent;
    const chars = text.split('');
    let currentText = '';
    const startDelay = totalDuration;

    chars.forEach((char, ci) => {
      const charTime = startDelay + ci * 0.035;
      totalDuration = charTime + 0.035;

      gsap.to(newP, {
        duration: 0.01,
        delay: charTime,
        onStart: () => {
          currentText += char;
          newP.textContent = currentText;
          // Move cursor to end of this paragraph
          updateCursorPosition(newP);
        }
      });
    });

    // Reveal paragraph with fade after typing
    const revealDelay = startDelay + chars.length * 0.035 + 0.1;
    gsap.to(newP, {
      opacity: 1,
      delay: revealDelay,
      duration: 0.4,
      ease: 'power2.out',
      onStart: () => newP.classList.add('revealed')
    });
  });

  // Hide cursor after all typing
  const totalTypeTime = totalDuration + 0.5;
  gsap.to(letterCursor, {
    opacity: 0,
    delay: totalTypeTime,
    duration: 0.3,
    ease: 'power2.out',
    onComplete: () => { letterCursor.style.display = 'none'; }
  });

  // Restore music volume after reading
  gsap.to(bgMusic, {
    volume: originalVolume,
    delay: totalTypeTime + 1,
    duration: 3,
    ease: 'power2.inOut'
  });
}

function updateCursorPosition(pElement) {
  const rect = pElement.getBoundingClientRect();
  const cardRect = letterCard.getBoundingClientRect();
  // Instead of precise positioning, let cursor follow the last line
  // Simple: place cursor at the end of the card
}

// ==============================================================
// 8. MEMORIES TIMELINE (GSAP ScrollTrigger)
// ==============================================================
function initMemories() {
  const cards = qsa('.memory-card');

  cards.forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, x: -40 },
      {
        opacity: 1, x: 0, duration: 0.8, delay: i * 0.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          once: true,
        }
      }
    );
  });

  addScrollIndicator(memories, 'مفاجأة أخيرة');
}

// ==============================================================
// MEMORY COUNTERS (GSAP count-up)
// ==============================================================
function initMemoryCounters() {
  gsap.fromTo('#counters-title',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: {
      trigger: '#memory-counters', start: 'top 70%', once: true
    }}
  );

  counterNumbers.forEach((el, i) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 2 + i * 0.3;

    gsap.fromTo(el,
      { textContent: 0 },
      {
        textContent: target,
        duration: duration,
        ease: 'power3.out',
        delay: 0.3 + i * 0.2,
        snap: { textContent: 1 },
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
        onUpdate: function() {
          const val = Math.round(this.targets()[0].textContent);
          el.textContent = val.toLocaleString();
        }
      }
    );

    // Pulsing glow on count
    gsap.to(el, {
      textShadow: '0 0 40px rgba(255, 107, 157, 0.6)',
      duration: 0.5,
      repeat: 1,
      yoyo: true,
      delay: 1.5 + i * 0.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el, start: 'top 85%', once: true,
      }
    });
  });
}

// ==============================================================
// SECRET MESSAGE
// ==============================================================
function initSecretMessage() {
  secretTrigger.addEventListener('click', () => {
    secretModal.classList.remove('hidden');
    gsap.fromTo('#secret-modal-card',
      { opacity: 0, scale: 0.85, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.7)' }
    );

    // Animate lock open
    secretLock.textContent = '🔓';
    setTimeout(() => { secretLock.textContent = '🔒'; }, 1500);
  });

  function closeSecretModal() {
    gsap.to('#secret-modal-card', {
      opacity: 0, scale: 0.9, y: 20, duration: 0.3, ease: 'power2.in',
      onComplete: () => secretModal.classList.add('hidden')
    });
  }

  secretClose.addEventListener('click', closeSecretModal);
  secretModalOverlay.addEventListener('click', closeSecretModal);

  // Keyboard close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !secretModal.classList.contains('hidden')) closeSecretModal();
  });
}

// ==============================================================
// HEARTBEAT SOUND (Web Audio API)
// ==============================================================
let heartbeatCtx = null;

function playHeartbeat() {
  try {
    if (!heartbeatCtx) heartbeatCtx = new (window.AudioContext || window.webkitAudioContext)();

    const now = heartbeatCtx.currentTime;

    // Lub (first beat)
    [0, 0.15].forEach((offset) => {
      const osc = heartbeatCtx.createOscillator();
      const gain = heartbeatCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(80, now + offset);
      osc.frequency.exponentialRampToValueAtTime(40, now + offset + 0.1);
      gain.gain.setValueAtTime(0, now + offset);
      gain.gain.linearRampToValueAtTime(0.8, now + offset + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.15);
      osc.connect(gain);
      gain.connect(heartbeatCtx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.2);
    });

    // Dub (second beat) - slightly softer
    [0.3, 0.42].forEach((offset) => {
      const osc = heartbeatCtx.createOscillator();
      const gain = heartbeatCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(70, now + offset);
      osc.frequency.exponentialRampToValueAtTime(35, now + offset + 0.08);
      gain.gain.setValueAtTime(0, now + offset);
      gain.gain.linearRampToValueAtTime(0.6, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.12);
      osc.connect(gain);
      gain.connect(heartbeatCtx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.15);
    });
  } catch (e) {
    // Silent fail if audio not available
  }
}

function playHeartbeatLoop(count = 5) {
  let i = 0;
  function beat() {
    if (i >= count) return;
    playHeartbeat();
    i++;
    setTimeout(beat, 850);
  }
  beat();
}

// ==============================================================
// 9. FINAL SURPRISE (GSAP + improved canvas effects)
// ==============================================================
function runFinalSurprise() {
  const tl = gsap.timeline();

  // Line 1
  tl.to(finalLine1, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }, 0.8)
    // Wait
    .to({}, { duration: 1.5 })
    // Fade out line 1, show line 2
    .to(finalLine1, { opacity: 0, duration: 0.4, ease: 'power2.in' })
    .call(() => {
      finalLine1.style.display = 'none';
      finalLine2.classList.remove('hidden');
    })
    .to(finalLine2, { opacity: 1, y: 0, duration: 1.2, ease: 'power4.out' }, '+=0.2')
    // Wait
    .to({}, { duration: 1.5 })
    // Fade out line 2, show heart
    .to(finalLine2, { opacity: 0, duration: 0.4, ease: 'power2.in' })
    .call(() => {
      finalLine2.style.display = 'none';
      finalHeartContainer.classList.remove('hidden');
      // Start fireworks, confetti, shooting stars
      initFireworks();
      initConfetti();
      initShootingStars();
    })
    .fromTo(finalHeartContainer,
      { opacity: 0, scale: 0 },
      { opacity: 1, scale: 1, duration: 1.5, ease: 'elastic.out(1, 0.5)' },
      '+=0.2'
    )
    // Wait
    .to({}, { duration: 2 })
    // Show birthday message
    .call(() => {
      finalMessage.classList.remove('hidden');
      // Start floating hearts
      setInterval(() => createFloatingHeart(), 350);
    })
    .fromTo('#final-message',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power4.out' },
      '+=0.2'
    )
    // ============================================================
    // EXTENDED ENDING
    // ============================================================
    // Wait before extended ending
    .to({}, { duration: 4 })
    .call(() => {
      // Dark overlay fades in
      gsap.to(extendedDarkOverlay, {
        opacity: 1, duration: 2, ease: 'power2.in',
        background: 'rgba(0, 0, 0, 1)',
      });
    })
    .to({}, { duration: 2 })
    // Show first extended line
    .call(() => {
      extendedLine1.classList.remove('hidden');
    })
    .to(extendedLine1, { opacity: 1, duration: 1.2, ease: 'power3.out' }, '+=0.3')
    .to({}, { duration: 2 })
    // Fade line 1, show line 2
    .to(extendedLine1, { opacity: 0, duration: 0.5, ease: 'power2.in' })
    .call(() => { extendedLine1.classList.add('hidden'); extendedLine2.classList.remove('hidden'); })
    .to(extendedLine2, { opacity: 1, duration: 1.2, ease: 'power4.out' }, '+=0.2')
    .to({}, { duration: 2 })
    // Fade line 2, show huge heart
    .to(extendedLine2, { opacity: 0, duration: 0.5, ease: 'power2.in' })
    .call(() => {
      extendedLine2.classList.add('hidden');
      extendedHeartContainer.classList.remove('hidden');
      // Play heartbeat
      playHeartbeatLoop(5);
    })
    .fromTo(extendedHeartContainer,
      { opacity: 0, scale: 0 },
      { opacity: 1, scale: 1, duration: 1.5, ease: 'elastic.out(1, 0.5)' },
      '+=0.2'
    )
    .to({}, { duration: 3 })
    // Fade heart, show final message
    .to(extendedHeartContainer, { opacity: 0, scale: 1.5, duration: 1, ease: 'power2.in' })
    .call(() => {
      extendedHeartContainer.classList.add('hidden');
      extendedFinal.classList.remove('hidden');
    })
    .to(extendedFinal, { opacity: 1, duration: 1.2, ease: 'power4.out' }, '+=0.2')
    .to({}, { duration: 2 })
    // Fade everything to black
    .to(extendedDarkOverlay, { opacity: 1, background: '#000000', duration: 2, ease: 'power2.in' })
    .to(extendedFinal, { opacity: 0, duration: 1, ease: 'power2.in' }, '-=1.5')
    .to(finalMessage, { opacity: 0, duration: 1, ease: 'power2.in' }, '-=1.5');
}

// ==============================================================
// FIREWORKS (improved canvas)
// ==============================================================
function initFireworks() {
  if (!fireworksCanvas) return;
  resizeCanvas(fireworksCanvas);
  const ctx = fireworksCanvas.getContext('2d');
  fireworksCanvas.style.pointerEvents = 'none';

  const particles = [];
  const colors = ['#ff6b9d', '#ff3b6f', '#d4af37', '#f0d060', '#ff1493', '#ff69b4', '#ffd700', '#ffffff', '#ff8c00', '#ff4500'];

  class FireworkParticle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.color = color;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 3;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.alpha = 1;
      this.decay = Math.random() * 0.015 + 0.008;
      this.size = Math.random() * 4 + 2;
      this.gravity = 0.04;
      this.trail = [];
      this.friction = 0.98;
    }

    update() {
      this.trail.push({ x: this.x, y: this.y, alpha: this.alpha });
      if (this.trail.length > 10) this.trail.shift();

      this.vx *= this.friction;
      this.vy *= this.friction;
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= this.decay;
    }

    draw(ctx) {
      // Draw trail
      this.trail.forEach((t, i) => {
        const ratio = i / this.trail.length;
        ctx.beginPath();
        ctx.arc(t.x, t.y, this.size * ratio * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${hexToRgb(this.color)}, ${t.alpha * 0.2 * ratio})`;
        ctx.fill();
      });

      // Main particle with glow
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${hexToRgb(this.color)}, ${this.alpha})`;
      ctx.fill();

      // Outer glow
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${hexToRgb(this.color)}, ${this.alpha * 0.15})`;
      ctx.fill();
    }
  }

  function hexToRgb(hex) {
    const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return r ? `${parseInt(r[1], 16)}, ${parseInt(r[2], 16)}, ${parseInt(r[3], 16)}` : '255, 255, 255';
  }

  function createExplosion() {
    const x = Math.random() * fireworksCanvas.width * 0.8 + fireworksCanvas.width * 0.1;
    const y = Math.random() * fireworksCanvas.height * 0.5 + fireworksCanvas.height * 0.1;
    const colorCount = Math.floor(Math.random() * 3) + 2;
    const usedColors = [];

    for (let i = 0; i < colorCount; i++) {
      let color;
      do { color = colors[Math.floor(Math.random() * colors.length)]; }
      while (usedColors.includes(color));
      usedColors.push(color);
    }

    for (let i = 0; i < 120; i++) {
      const color = usedColors[Math.floor(Math.random() * usedColors.length)];
      particles.push(new FireworkParticle(x, y, color));
    }
  }

  // Spawn initial bursts
  for (let i = 0; i < 5; i++) {
    setTimeout(() => createExplosion(), i * 400);
  }

  let lastSpawn = Date.now();
  function animate() {
    if (!fireworksCanvas || !fireworksCanvas.isConnected) { fireworksAnimId = null; return; }

    ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

    const now = Date.now();
    if (now - lastSpawn > 400 + Math.random() * 600) {
      createExplosion();
      lastSpawn = now;
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update();
      particles[i].draw(ctx);
      if (particles[i].alpha <= 0) particles.splice(i, 1);
    }

    fireworksAnimId = requestAnimationFrame(animate);
  }

  animate();
  window.addEventListener('resize', () => resizeCanvas(fireworksCanvas));
}

// ==============================================================
// CONFETTI (improved canvas)
// ==============================================================
function initConfetti() {
  if (!confettiCanvas) return;
  resizeCanvas(confettiCanvas);
  const ctx = confettiCanvas.getContext('2d');
  confettiCanvas.style.pointerEvents = 'none';

  const pieces = [];
  const confettiColors = ['#ff6b9d', '#ff3b6f', '#d4af37', '#f0d060', '#ff1493', '#ff69b4', '#ffd700', '#ffffff', '#ff8c00', '#ff4500', '#00ff88', '#00bfff'];

  class ConfettiPiece {
    constructor() {
      this.x = Math.random() * confettiCanvas.width;
      this.y = -20 - Math.random() * 100;
      this.w = Math.random() * 12 + 4;
      this.h = Math.random() * 8 + 3;
      this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 12;
      this.speedY = Math.random() * 3 + 1.5;
      this.speedX = (Math.random() - 0.5) * 2;
      this.wobble = Math.random() * 3;
      this.wobbleSpeed = Math.random() * 0.04 + 0.02;
      this.time = Math.random() * 100;
      this.shape = Math.random() > 0.5 ? 'rect' : 'circle';
    }

    update() {
      this.time += this.wobbleSpeed;
      this.x += this.speedX + Math.sin(this.time) * this.wobble;
      this.y += this.speedY;
      this.rotation += this.rotationSpeed;
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.fillStyle = this.color;
      ctx.shadowColor = this.color;
      ctx.shadowBlur = 6;

      if (this.shape === 'rect') {
        ctx.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, this.w / 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  function spawnConfetti() {
    for (let i = 0; i < 8; i++) pieces.push(new ConfettiPiece());
  }

  function animate() {
    if (!confettiCanvas || !confettiCanvas.isConnected) { confettiAnimId = null; return; }
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    spawnConfetti();

    for (let i = pieces.length - 1; i >= 0; i--) {
      pieces[i].update();
      pieces[i].draw(ctx);
      if (pieces[i].y > confettiCanvas.height + 30) pieces.splice(i, 1);
    }

    if (pieces.length > 300) pieces.splice(0, pieces.length - 300);
    confettiAnimId = requestAnimationFrame(animate);
  }

  animate();
  window.addEventListener('resize', () => resizeCanvas(confettiCanvas));
}

// ==============================================================
// SHOOTING STARS (canvas)
// ==============================================================
function initShootingStars() {
  if (!shootingStarsCanvas) return;
  resizeCanvas(shootingStarsCanvas);
  const ctx = shootingStarsCanvas.getContext('2d');
  shootingStarsCanvas.style.pointerEvents = 'none';

  const stars = [];

  class ShootingStar {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * shootingStarsCanvas.width;
      this.y = Math.random() * shootingStarsCanvas.height * 0.4;
      this.length = Math.random() * 80 + 40;
      this.speed = Math.random() * 12 + 6;
      this.angle = Math.PI / 4 + (Math.random() - 0.5) * 0.3;
      this.vx = Math.cos(this.angle) * this.speed;
      this.vy = Math.sin(this.angle) * this.speed;
      this.alpha = 1;
      this.trail = [];
      this.life = 0;
      this.maxLife = 60 + Math.random() * 40;
    }

    update() {
      this.trail.push({ x: this.x, y: this.y });
      if (this.trail.length > 15) this.trail.shift();

      this.x += this.vx;
      this.y += this.vy;
      this.vx *= 0.98;
      this.vy *= 0.98;
      this.life++;

      if (this.life < this.maxLife * 0.3) {
        this.alpha = this.life / (this.maxLife * 0.3);
      } else {
        this.alpha = 1 - (this.life - this.maxLife * 0.3) / (this.maxLife * 0.7);
      }

      if (this.life >= this.maxLife || this.alpha <= 0) this.reset();
    }

    draw(ctx) {
      // Draw trail
      for (let i = 0; i < this.trail.length - 1; i++) {
        const t = this.trail[i];
        const ratio = i / this.trail.length;
        ctx.beginPath();
        ctx.arc(t.x, t.y, 1 * ratio, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha * 0.3 * ratio})`;
        ctx.fill();
      }

      // Draw main star with tail
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.x - this.vx * 2, this.y - this.vy * 2);
      ctx.strokeStyle = `rgba(255, 255, 255, ${this.alpha * 0.8})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
      ctx.fill();

      // Glow
      ctx.beginPath();
      ctx.arc(this.x, this.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha * 0.1})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 3; i++) {
    const star = new ShootingStar();
    star.life = Math.random() * star.maxLife;
    stars.push(star);
  }

  function animate() {
    if (!shootingStarsCanvas || !shootingStarsCanvas.isConnected) { shootingStarsAnimId = null; return; }

    ctx.clearRect(0, 0, shootingStarsCanvas.width, shootingStarsCanvas.height);

    stars.forEach(star => {
      star.update();
      star.draw(ctx);
    });

    shootingStarsAnimId = requestAnimationFrame(animate);
  }

  animate();
  window.addEventListener('resize', () => resizeCanvas(shootingStarsCanvas));
}

// ==============================================================
// REPLAY BUTTON
// ==============================================================
replayBtn.addEventListener('click', () => { location.reload(); });

// ==============================================================
// INTERSECTION OBSERVERS FOR PROGRESSIVE REVEAL
// ==============================================================
function setupAutoTransitions() {
  const sectionsToReveal = [photoStory, videoStory, reasonsSection, loveLetter, memories, memoryCounters, secretMessageSection, finalSurprise];

  // When timer enters viewport, reveal sections below
  const timerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.target === timerSection) {
        sectionsToReveal.forEach((section, i) => {
          setTimeout(() => showSection(section), (i + 1) * 2000);
        });
        timerObserver.unobserve(timerSection);
      }
    });
  }, { threshold: 0.1 });
  timerObserver.observe(timerSection);

  // Photo Story
  const photoObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !e.target.dataset.initialized) {
        initPhotoStory();
        e.target.dataset.initialized = 'true';
      }
    });
  }, { threshold: 0.1 });
  photoObs.observe(photoStory);

  // Video Story
  const videoObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !e.target.dataset.initialized) {
        initVideoStory();
        e.target.dataset.initialized = 'true';
      }
    });
  }, { threshold: 0.1 });
  videoObs.observe(videoStory);

  // Reasons Section
  const reasonsObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !e.target.dataset.initialized) {
        initReasons();
        createStars($('reasons-particles'), 60);
        e.target.dataset.initialized = 'true';
      }
    });
  }, { threshold: 0.1 });
  reasonsObs.observe(reasonsSection);

  // Love Letter
  const letterObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !e.target.dataset.initialized) {
        revealLoveLetter();
        e.target.dataset.initialized = 'true';
      }
    });
  }, { threshold: 0.3 });
  letterObs.observe(loveLetter);

  // Memories
  const memoryObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !e.target.dataset.initialized) {
        initMemories();
        e.target.dataset.initialized = 'true';
      }
    });
  }, { threshold: 0.1 });
  memoryObs.observe(memories);

  // Final Surprise
  const finalObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !e.target.dataset.initialized) {
        runFinalSurprise();
        e.target.dataset.initialized = 'true';
      }
    });
  }, { threshold: 0.1 });
  finalObs.observe(finalSurprise);

  // Memory Counters
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !e.target.dataset.initialized) {
        initMemoryCounters();
        e.target.dataset.initialized = 'true';
      }
    });
  }, { threshold: 0.2 });
  counterObs.observe(memoryCounters);

  // Secret Message
  const secretObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !e.target.dataset.initialized) {
        initSecretMessage();
        e.target.dataset.initialized = 'true';
      }
    });
  }, { threshold: 0.3 });
  secretObs.observe(secretMessageSection);
}

// ==============================================================
// INITIALIZATION
// ==============================================================
function init() {
  // Create starfield on loading screen
  createStars(starsCanvas, 200);

  // Start floating hearts on loading screen
  startHeartsLoop(loadingScreen, 500);

  // Initialise music system
  initMusicSystem();

  // Run loading sequence with GSAP
  runLoadingSequence();

  // Setup observers for progressive reveal
  setupAutoTransitions();

  // Handle window resize for all canvases
  window.addEventListener('resize', () => {
    [starsCanvas, passwordStars, introParticles, timerParticles,
     letterParticles, fireworksCanvas, confettiCanvas, shootingStarsCanvas, ambientCanvas]
      .forEach(c => { if (c) resizeCanvas(c); });
  });

  // Animate password screen when it becomes visible
  const passwordObserver = new MutationObserver(() => {
    if (!passwordScreen.classList.contains('hidden')) {
      animatePasswordIn();
      passwordObserver.disconnect();
    }
  });
  passwordObserver.observe(passwordScreen, { attributes: true, attributeFilter: ['class'] });
}

document.addEventListener('DOMContentLoaded', init);
