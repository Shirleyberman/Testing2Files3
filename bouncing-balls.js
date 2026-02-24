const canvas = document.getElementById('container');
const ctx = canvas.getContext('2d');

const balls = [
  { x: 80,  y: 80,  vx: 3,    vy: 2.5,  r: 18, color: 'orange'  },
  { x: 520, y: 70,  vx: -2.5, vy: 3,    r: 18, color: 'magenta' },
  { x: 120, y: 260, vx: 2,    vy: -3,   r: 18, color: 'limegreen' },
  { x: 450, y: 230, vx: -3.2, vy: -2.2, r: 18, color: 'yellow' },

  // extra orange balls
  { x: 200, y: 100, vx: 2.8,  vy: 2.1,  r: 18, color: 'orange' },
  { x: 350, y: 150, vx: -3.1, vy: 2.7,  r: 18, color: 'orange' },
  { x: 250, y: 220, vx: 2.3,  vy: -2.9, r: 18, color: 'orange' },
  { x: 500, y: 280, vx: -2.6, vy: -2.4, r: 18, color: 'orange' }
];

function handleCollisions() {
  for (let i = 0; i < balls.length; i++) {
    for (let j = i + 1; j < balls.length; j++) {
      const b1 = balls[i];
      const b2 = balls[j];

      const dx = b2.x - b1.x;
      const dy = b2.y - b1.y;
      const distSq = dx * dx + dy * dy;
      const minDist = b1.r + b2.r;

      if (distSq <= minDist * minDist) {
        const dist = Math.sqrt(distSq) || 0.0001;
        const nx = dx / dist;
        const ny = dy / dist;

        const overlap = minDist - dist;
        const halfOverlap = overlap / 2;
        b1.x -= nx * halfOverlap;
        b1.y -= ny * halfOverlap;
        b2.x += nx * halfOverlap;
        b2.y += ny * halfOverlap;

        const dvx = b1.vx - b2.vx;
        const dvy = b1.vy - b2.vy;
        const relVelAlongNormal = dvx * nx + dvy * ny;

        if (relVelAlongNormal > 0) continue;

        const impulse = -2 * relVelAlongNormal / 2;
        const ix = impulse * nx;
        const iy = impulse * ny;

        b1.vx += ix;
        b1.vy += iy;
        b2.vx -= ix;
        b2.vy -= iy;
      }
    }
  }
}

function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const b of balls) {
    b.x += b.vx;
    b.y += b.vy;

    if (b.x - b.r < 0 || b.x + b.r > canvas.width)  b.vx *= -1;
    if (b.y - b.r < 0 || b.y + b.r > canvas.height) b.vy *= -1;
  }

  handleCollisions();

  for (const b of balls) {
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fillStyle = b.color;
    ctx.fill();
  }

  requestAnimationFrame(update);
}

update();