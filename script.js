// ==========================================
// 1. EFEK HUJAN KELOPAK MAWAR & LOVE
// ==========================================
const petalsCanvas = document.getElementById('petals-canvas');
const pCtx = petalsCanvas.getContext('2d');
let particles = [];

function resizePetalsCanvas() {
  petalsCanvas.width = window.innerWidth;
  petalsCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizePetalsCanvas);
resizePetalsCanvas();

class FallingItem {
  constructor() {
    this.reset(true);
  }
  reset(initial = false) {
    this.x = Math.random() * petalsCanvas.width;
    this.y = initial ? Math.random() * petalsCanvas.height : -30;
    this.size = 10 + Math.random() * 14;
    this.speedY = 1 + Math.random() * 2.2;
    this.speedX = (Math.random() - 0.5) * 1.4;
    this.angle = Math.random() * Math.PI * 2;
    this.spin = (Math.random() - 0.5) * 0.04;
    this.type = Math.random() > 0.35 ? 'petal' : 'heart';
    this.color = Math.random() > 0.5 ? '#c81d32' : '#ff2e4c';
  }
  update() {
    this.y += this.speedY;
    this.x += this.speedX + Math.sin(this.y * 0.02) * 0.5;
    this.angle += this.spin;
    if (this.y > petalsCanvas.height + 30) {
      this.reset();
    }
  }
  draw() {
    pCtx.save();
    pCtx.translate(this.x, this.y);
    pCtx.rotate(this.angle);
    pCtx.fillStyle = this.color;
    pCtx.globalAlpha = 0.78;

    if (this.type === 'petal') {
      pCtx.beginPath();
      pCtx.moveTo(0, -this.size / 2);
      pCtx.bezierCurveTo(this.size / 2, -this.size / 2, this.size / 2, this.size / 2, 0, this.size / 2);
      pCtx.bezierCurveTo(-this.size / 2, this.size / 2, -this.size / 2, -this.size / 2, 0, -this.size / 2);
      pCtx.fill();
    } else {
      const s = this.size * 0.55;
      pCtx.beginPath();
      pCtx.moveTo(0, s * 0.3);
      pCtx.bezierCurveTo(0, -s * 0.3, -s, -s * 0.3, -s, s * 0.3);
      pCtx.bezierCurveTo(-s, s * 0.9, 0, s * 1.3, 0, s * 1.6);
      pCtx.bezierCurveTo(0, s * 1.3, s, s * 0.9, s, s * 0.3);
      pCtx.bezierCurveTo(s, -s * 0.3, 0, -s * 0.3, 0, s * 0.3);
      pCtx.fill();
    }
    pCtx.restore();
  }
}

for (let i = 0; i < 55; i++) {
  particles.push(new FallingItem());
}

function animateFalling() {
  pCtx.clearRect(0, 0, petalsCanvas.width, petalsCanvas.height);
  particles.forEach((p) => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateFalling);
}
animateFalling();

// ==========================================
// 2. LOGIKA SANDI (101223) & PEMUTARAN LAGU
// ==========================================
const CORRECT_PIN = '101223';
let currentPin = '';

const pinDots = document.querySelectorAll('.pin-dot');
const pinError = document.getElementById('pin-error');
const bgMusic = document.getElementById('bg-music');

function switchPage(pageId) {
  document.querySelectorAll('.page').forEach((sec) => sec.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
}

function updatePinUI() {
  pinDots.forEach((dot, idx) => {
    dot.classList.toggle('filled', idx < currentPin.length);
  });

  if (currentPin.length === 6) {
    if (currentPin === CORRECT_PIN) {
      pinError.textContent = '';
      // Putar lagu Nidji - Rahasia Hati langsung setelah sandi benar
      bgMusic.volume = 0.85;
      bgMusic.play().catch(() => {
        console.log('Autoplay diblokir browser sampai ada interaksi tambahan.');
      });
      setTimeout(() => switchPage('page-story'), 300);
    } else {
      pinError.textContent = 'Kode salah, coba ingat tanggal jadian kita (101223) ❤️';
      setTimeout(() => {
        currentPin = '';
        updatePinUI();
      }, 700);
    }
  }
}

document.querySelectorAll('.key-btn[data-key]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (currentPin.length < 6) {
      currentPin += btn.dataset.key;
      pinError.textContent = '';
      updatePinUI();
    }
  });
});

document.getElementById('del-btn').addEventListener('click', () => {
  currentPin = currentPin.slice(0, -1);
  updatePinUI();
});

document.getElementById('clear-btn').addEventListener('click', () => {
  currentPin = '';
  pinError.textContent = '';
  updatePinUI();
});

// ==========================================
// 3. NAVIGASI KE HALAMAN LOVE MAWAR INTERAKTIF
// ==========================================
document.getElementById('btn-to-heart').addEventListener('click', () => {
  switchPage('page-heart');
  initHeartPetals();
});

const heartCanvas = document.getElementById('heart-canvas');
const hCtx = heartCanvas.getContext('2d');
let heartPetals = [];
let pointer = { x: -999, y: -999 };
let heartTime = 0;

function initHeartPetals() {
  heartPetals = [];
  const cx = heartCanvas.width / 2;
  const cy = heartCanvas.height / 2 - 10;
  const total = 260;

  for (let i = 0; i < total; i++) {
    const t = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random());
    // Rumus parametrik bentuk hati
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

    const scale = 8.8 * r;
    const baseX = cx + hx * scale;
    const baseY = cy + hy * scale;

    heartPetals.push({
      baseX,
      baseY,
      x: baseX,
      y: baseY,
      vx: 0,
      vy: 0,
      size: 7 + Math.random() * 6,
      angle: Math.random() * Math.PI * 2,
      color: ['#9e0b1f', '#c81d32', '#e6223c', '#ff3b56'][Math.floor(Math.random() * 4)]
    });
  }
}

function updatePointer(e) {
  const rect = heartCanvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  pointer.x = ((clientX - rect.left) / rect.width) * heartCanvas.width;
  pointer.y = ((clientY - rect.top) / rect.height) * heartCanvas.height;
}

heartCanvas.addEventListener('mousemove', updatePointer);
heartCanvas.addEventListener('touchmove', updatePointer, { passive: true });
heartCanvas.addEventListener('mouseleave', () => {
  pointer.x = -999;
  pointer.y = -999;
});

function animateHeart() {
  hCtx.clearRect(0, 0, heartCanvas.width, heartCanvas.height);
  heartTime += 0.05;
  const beat = 1 + Math.sin(heartTime * 2) * 0.04;
  const cx = heartCanvas.width / 2;
  const cy = heartCanvas.height / 2 - 10;

  heartPetals.forEach((p) => {
    const targetX = cx + (p.baseX - cx) * beat;
    const targetY = cy + (p.baseY - cy) * beat;

    const dx = p.x - pointer.x;
    const dy = p.y - pointer.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 48) {
      const force = (48 - dist) / 48;
      p.vx += (dx / (dist || 1)) * force * 4.5;
      p.vy += (dy / (dist || 1)) * force * 4.5;
    }

    p.vx += (targetX - p.x) * 0.08;
    p.vy += (targetY - p.y) * 0.08;
    p.vx *= 0.82;
    p.vy *= 0.82;
    p.x += p.vx;
    p.y += p.vy;

    hCtx.save();
    hCtx.translate(p.x, p.y);
    hCtx.rotate(p.angle + Math.sin(heartTime) * 0.15);
    hCtx.fillStyle = p.color;
    hCtx.beginPath();
    hCtx.ellipse(0, 0, p.size * 0.65, p.size * 0.4, 0, 0, Math.PI * 2);
    hCtx.fill();
    hCtx.restore();
  });

  requestAnimationFrame(animateHeart);
}
animateHeart();

// Pilihan Iya / Tidak
document.getElementById('btn-no').addEventListener('click', () => {
  document.getElementById('sad-reaction').classList.remove('hidden');
});

document.getElementById('btn-yes').addEventListener('click', () => {
  switchPage('page-gallery');
  startStoryGallery();
});

// ==========================================
// 4. GALERI ALA IG STORY (10 DETIK PER FOTO)
// ==========================================
const photos = [
  'foto1.jpeg',
  'foto2.jpeg',
  'foto3.jpeg',
  'foto4.jpeg',
  'foto5.jpeg'
];

const SLIDE_DURATION = 10000; // 10 detik per foto
let currentSlide = 0;
let slideStartTime = null;
let animFrameId = null;

const progressBarsContainer = document.getElementById('progress-bars');
const storyImg = document.getElementById('story-img');

function buildProgressBars() {
  progressBarsContainer.innerHTML = '';
  photos.forEach((_, idx) => {
    const track = document.createElement('div');
    track.className = 'progress-track';
    const fill = document.createElement('div');
    fill.className = 'progress-fill';
    fill.id = `fill-${idx}`;
    track.appendChild(fill);
    progressBarsContainer.appendChild(track);
  });
}

function showSlide(index) {
  currentSlide = (index + photos.length) % photos.length;
  storyImg.src = photos[currentSlide];
  slideStartTime = performance.now();

  photos.forEach((_, idx) => {
    const fill = document.getElementById(`fill-${idx}`);
    if (idx < currentSlide) fill.style.width = '100%';
    else if (idx > currentSlide) fill.style.width = '0%';
  });
}

function updateStoryProgress(now) {
  if (!slideStartTime) slideStartTime = now;
  const elapsed = now - slideStartTime;
  const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);

  const activeFill = document.getElementById(`fill-${currentSlide}`);
  if (activeFill) activeFill.style.width = `${pct}%`;

  if (elapsed >= SLIDE_DURATION) {
    showSlide(currentSlide + 1);
  }
  animFrameId = requestAnimationFrame(updateStoryProgress);
}

function startStoryGallery() {
  buildProgressBars();
  showSlide(0);
  if (animFrameId) cancelAnimationFrame(animFrameId);
  animFrameId = requestAnimationFrame(updateStoryProgress);
}

document.getElementById('tap-prev').addEventListener('click', () => {
  showSlide(currentSlide - 1);
});

document.getElementById('tap-next').addEventListener('click', () => {
  showSlide(currentSlide + 1);
});

document.getElementById('btn-mute').addEventListener('click', (e) => {
  bgMusic.muted = !bgMusic.muted;
  e.target.textContent = bgMusic.muted ? '🔇' : '🔊';
});