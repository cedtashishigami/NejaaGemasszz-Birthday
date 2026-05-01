/* ═══════════════════════════════════════════
   BIRTHDAY WEBSITE · script.js
   ═══════════════════════════════════════════ */

// ── 1. SAKURA PETAL FALL ──────────────────────
(function spawnPetals() {
  const container = document.getElementById('petals');
  const emojis = ['🌸', '🌺', '✿', '❀', '💮', '🌷'];

  function createPetal() {
    const el = document.createElement('div');
    el.style.cssText = `
      position:absolute;
      top:-40px;
      left:${Math.random()*100}vw;
      font-size:${10 + Math.random()*18}px;
      opacity:${0.5 + Math.random()*0.5};
      animation: petalFall ${5 + Math.random()*8}s ${Math.random()*4}s linear forwards;
      pointer-events:none;
      user-select:none;
    `;
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    container.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }

  // Launch petals continuously
  setInterval(createPetal, 600);
  // Initial burst
  for (let i = 0; i < 10; i++) setTimeout(createPetal, i * 200);
})();


// ── 2. MUSIC PLAYER ──────────────────────────
const audio    = document.getElementById('bgMusic');
const icon     = document.getElementById('musicIcon');
const songTitle = document.getElementById('songTitle');
const progress  = document.getElementById('progressFill');
let playing = false;

// Try to set song title from file name
audio.addEventListener('loadedmetadata', () => {
  const src = audio.currentSrc || '';
  const name = src.split('/').pop().replace(/\.[^.]+$/, '').replace(/-|_/g, ' ');
  songTitle.textContent = name || 'Our Song 🎵';
});

audio.addEventListener('error', () => {
  songTitle.textContent = 'Add song.mp3 to /music/';
});

audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    progress.style.width = (audio.currentTime / audio.duration * 100) + '%';
  }
});

function toggleMusic() {
  if (playing) {
    audio.pause();
    icon.textContent = '▶';
    playing = false;
  } else {
    audio.play().then(() => {
      icon.textContent = '⏸';
      playing = true;
    }).catch(() => {
      // Autoplay blocked; wait for user interaction
      songTitle.textContent = 'Tap ▶ to play ♪';
    });
  }
}

// Auto-play on first user interaction
document.addEventListener('click', function autoPlay() {
  if (!playing) {
    audio.play().then(() => {
      icon.textContent = '⏸';
      playing = true;
    }).catch(() => {});
  }
  document.removeEventListener('click', autoPlay);
}, { once: true });


// ── 3. SCROLL-REVEAL (lightweight AOS) ───────
const revealCards = document.querySelectorAll('.memory-card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealCards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(40px)';
  card.style.transition = 'opacity .7s ease, transform .7s ease';
  observer.observe(card);
});


// ── 4. CONFETTI on WISH SECTION ───────────────
const wishSection = document.querySelector('.wish-section');
const confettiContainer = document.getElementById('confetti');
let confettiFired = false;

const confettiObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !confettiFired) {
      confettiFired = true;
      fireConfetti();
    }
  });
}, { threshold: 0.3 });

confettiObserver.observe(wishSection);

function fireConfetti() {
  const shapes  = ['🎊', '🎉', '✨', '💖', '🌸', '💎', '⭐', '🎈', '🎀', '💕'];
  const count   = 60;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.style.cssText = `
        position:absolute;
        top:-30px;
        left:${Math.random()*100}%;
        font-size:${14 + Math.random()*16}px;
        opacity:1;
        animation: confettiFall ${2.5 + Math.random()*3}s ${Math.random()*1.5}s ease-in forwards;
        pointer-events:none;
      `;
      el.textContent = shapes[Math.floor(Math.random() * shapes.length)];
      confettiContainer.appendChild(el);
      el.addEventListener('animationend', () => el.remove());
    }, i * 80);
  }
}


// ── 5. SMOOTH ENTRANCE for hero elements ─────
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});


// ── 6. PARALLAX on hero deco ─────────────────
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const decoL = document.querySelector('.hero-deco.left');
  const decoR = document.querySelector('.hero-deco.right');
  if (decoL) decoL.style.transform = `translateY(calc(-50% + ${scrollY * .15}px))`;
  if (decoR) decoR.style.transform = `translateY(calc(-50% + ${scrollY * .1}px))`;
});


// ── 7. MEMORY CARD image fallback ────────────
document.querySelectorAll('.memory-img-wrap img').forEach(img => {
  img.addEventListener('error', function() {
    this.style.display = 'none';
    const wrap = this.parentElement;
    const placeholder = document.createElement('div');
    const icons = ['🌸', '🌺', '📸', '💕', '🎂'];
    const idx   = Array.from(document.querySelectorAll('.memory-img-wrap img')).indexOf(img);
    placeholder.style.cssText = `
      width:100%; height:100%;
      display:flex; align-items:center; justify-content:center;
      font-size:4rem;
      background:linear-gradient(135deg,#f7c5d0,#f0d9a8);
    `;
    placeholder.textContent = icons[idx % icons.length];
    wrap.insertBefore(placeholder, wrap.firstChild);
  });
});
