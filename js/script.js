// Custom cursor
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function animateCursor() {
  rx += (mx - rx) * 0.15;
  ry += (my - ry) * 0.15;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animateCursor);
})();

document.querySelectorAll('a, button, .vibe-bubble, .exp-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '28px'; cursor.style.height = '28px';
    cursor.style.background = 'var(--teal)';
    ring.style.width = '60px'; ring.style.height = '60px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '16px'; cursor.style.height = '16px';
    cursor.style.background = 'var(--coral)';
    ring.style.width = '44px'; ring.style.height = '44px';
  });
});

// Parallax hero elements
const heroBg1 = document.querySelector('.hero-bg-shape');
const heroBg2 = document.querySelector('.hero-bg-shape2');
const badges  = document.querySelectorAll('.hero-badge');
document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;
  if (heroBg1) heroBg1.style.transform = `translate(${x * 18}px, ${y * 12}px)`;
  if (heroBg2) heroBg2.style.transform = `translate(${-x * 14}px, ${-y * 10}px)`;
  badges.forEach((b, i) => {
    const factor = (i + 1) * 6;
    b.style.transform = `translate(${x * factor}px, ${y * factor * 0.5}px)`;
  });
});

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });
revealEls.forEach(el => observer.observe(el));

// Vibe picker
const vibeData = {
  dreamer: {
    headline: '🌊 The Dreamer — Social & Community',
    body: 'You believe connection is the most radical act. We build events that <strong>dissolve strangers into kindred spirits</strong> — immersive social worlds where every stranger becomes a familiar face, every corner holds a conversation worth having. Think curated serendipity: art that provokes, spaces that breathe, moments that linger.',
    cls: 'reveal-teal'
  },
  disruptor: {
    headline: '⚡ The Disruptor — Marketing & Campaigns',
    body: 'Your brand has something to say and the world needs to hear it — loudly, viscerally, unforgettably. We engineer <strong>brand experiences that bypass the scroll and land in the body</strong>. Activations, stunts, pop-up worlds, and immersive launches that don\'t just get coverage — they become culture.',
    cls: 'reveal-coral'
  },
  celebrate: {
    headline: '🎉 The Celebrant — Parties & Milestones',
    body: 'Life\'s biggest moments deserve more than a venue and a playlist. We craft <strong>celebrations that feel like the event itself was written just for you</strong> — custom soundscapes, bespoke atmospheres, the kind of party guests talk about at their own weddings years from now.',
    cls: 'reveal-gold'
  }
};

function showVibe(type, el) {
  // reset all bubbles
  document.querySelectorAll('.vibe-bubble').forEach(b => b.classList.remove('active'));
  el.classList.add('active');

  const data = vibeData[type];
  const box = document.getElementById('vibe-content');
  const h = document.getElementById('vibe-headline');
  const b = document.getElementById('vibe-body');

  box.style.display = 'block';
  box.className = 'vibe-reveal ' + data.cls;
  h.textContent = data.headline;
  b.innerHTML = data.body;

  setTimeout(() => box.classList.add('visible'), 10);
}

// Carousel drag-scroll
const track = document.querySelector('.carousel-track-wrapper');
let isDown = false, startX, scrollL;
track.addEventListener('mousedown', e => { isDown = true; startX = e.pageX - track.offsetLeft; scrollL = track.scrollLeft; });
track.addEventListener('mouseleave', () => isDown = false);
track.addEventListener('mouseup', () => isDown = false);
track.addEventListener('mousemove', e => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - track.offsetLeft;
  track.scrollLeft = scrollL - (x - startX) * 1.5;
});