/**
 * Simple ambient visualizer
 * Creates subtle animated background based on audio
 */

let canvas = null;
let ctx = null;
let animationId = null;
let particles = [];
const PARTICLE_COUNT = 50;

export function init(canvasElement) {
  canvas = canvasElement;
  ctx = canvas.getContext('2d');

  resize();
  window.addEventListener('resize', resize);

  // Create particles
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(createParticle());
  }
}

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticle() {
  return {
    x: Math.random() * (canvas?.width || window.innerWidth),
    y: Math.random() * (canvas?.height || window.innerHeight),
    radius: Math.random() * 2 + 1,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    alpha: Math.random() * 0.5 + 0.1
  };
}

function animate() {
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    // Update position
    p.x += p.vx;
    p.y += p.vy;

    // Wrap around edges
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;

    // Draw - using gold color to match dark theme
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(212, 168, 75, ${p.alpha})`;
    ctx.fill();
  });

  animationId = requestAnimationFrame(animate);
}

export function start() {
  if (!animationId) {
    animate();
  }
}

export function stop() {
  if (animationId) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

export function setIntensity(level) {
  // Could adjust particle speed/count based on audio level
  particles.forEach(p => {
    p.vx = (Math.random() - 0.5) * (0.5 + level);
    p.vy = (Math.random() - 0.5) * (0.5 + level);
  });
}
