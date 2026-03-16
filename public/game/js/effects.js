/* eslint-disable @typescript-eslint/no-unused-vars */

const pourCanvas = document.getElementById('pourCanvas');
const ctx = pourCanvas.getContext('2d');

let pourParticles = [];
let pourAnim = null;
let emitter = null;

function resizeCanvas() {
  const ba = document.getElementById('boardArea');
  const r = ba.getBoundingClientRect();
  pourCanvas.width = r.width;
  pourCanvas.height = r.height;
  pourCanvas.style.width = `${r.width}px`;
  pourCanvas.style.height = `${r.height}px`;
}

function bezierPt(t, sx, sy, cpx, cpy, dx, dy) {
  const mt = 1 - t;
  return {
    x: mt * mt * sx + 2 * mt * t * cpx + t * t * dx,
    y: mt * mt * sy + 2 * mt * t * cpy + t * t * dy,
  };
}

function bezierTangent(t, sx, sy, cpx, cpy, dx, dy) {
  const mt = 1 - t;
  return {
    x: 2 * mt * (cpx - sx) + 2 * t * (dx - cpx),
    y: 2 * mt * (cpy - sy) + 2 * t * (dy - cpy),
  };
}

function perp(tx, ty) {
  const l = Math.hypot(tx, ty) || 1;
  return { x: -ty / l, y: tx / l };
}

class Droplet {
  constructor(x, y, vx, vy, r, cm, cl, cd) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.r = r;
    this.cm = cm;
    this.cl = cl;
    this.cd = cd;
    this.life = 1;
    this.decay = 0.028 + Math.random() * 0.014;
    this.grav = 0.32;
    this.drag = 0.985;
    this.phase = Math.random() * Math.PI * 2;
    this.wobbleAmp = 0.12 + Math.random() * 0.08;
    this.wobbleSpeed = 0.18 + Math.random() * 0.12;
    this.isSplash = false;
  }

  update() {
    this.vy += this.grav;
    this.vx *= this.drag;
    this.vy *= this.drag;
    this.x += this.vx;
    this.y += this.vy;
    this.life -= this.decay;
    this.phase += this.wobbleSpeed;
  }

  draw(c) {
    if (this.life <= 0) return;
    const speed = Math.hypot(this.vx, this.vy);
    const angle = Math.atan2(this.vy, this.vx);
    const stretch = Math.min(1 + speed * 0.055, 2.2);
    const squash = 1 / Math.sqrt(stretch);
    const wobR = this.r * (1 + Math.sin(this.phase) * this.wobbleAmp);

    c.save();
    c.globalAlpha = Math.min(this.life, 0.94);
    c.translate(this.x, this.y);
    c.rotate(angle);
    c.scale(stretch, squash);

    c.beginPath();
    c.arc(0, 0, wobR, 0, Math.PI * 2);
    c.fillStyle = this.cm;
    c.fill();

    c.beginPath();
    c.arc(-wobR * 0.28, -wobR * 0.28, wobR * 0.3, 0, Math.PI * 2);
    c.fillStyle = this.cl;
    c.globalAlpha = Math.min(this.life, 0.94) * 0.55;
    c.fill();

    c.beginPath();
    c.arc(-wobR * 0.38, -wobR * 0.38, wobR * 0.15, 0, Math.PI * 2);
    c.fillStyle = 'rgba(255,255,255,0.75)';
    c.globalAlpha = Math.min(this.life, 0.94) * 0.8;
    c.fill();

    c.restore();
  }
}

class CrownRing {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.r = 2;
    this.life = 1;
    this.maxR = 18 + Math.random() * 10;
  }

  update() {
    this.r += (this.maxR - this.r) * 0.18;
    this.life -= 0.055;
  }

  draw(c) {
    if (this.life <= 0) return;
    c.save();
    c.globalAlpha = this.life * 0.55;
    c.beginPath();
    c.ellipse(this.x, this.y, this.r, this.r * 0.3, 0, 0, Math.PI * 2);
    c.strokeStyle = this.color;
    c.lineWidth = 1.5 * (1 - this.r / this.maxR) + 0.5;
    c.stroke();
    c.restore();
  }
}

function buildStreamPolygon(sx, sy, cpx, cpy, dx, dy, tFront, streamW) {
  const N = 32;
  const pts = [];
  for (let side = 0; side < 2; side++) {
    for (let i = 0; i <= N; i++) {
      const u = side === 0 ? i / N : 1 - i / N;
      if (u > tFront + 0.03) continue;

      const { x: bx, y: by } = bezierPt(u, sx, sy, cpx, cpy, dx, dy);
      const { x: tx, y: ty } = bezierTangent(u, sx, sy, cpx, cpy, dx, dy);
      const { x: px, y: py } = perp(tx, ty);

      let w;
      const distFront = tFront - u;
      if (u < 0.1) {
        w = streamW * (2.2 - u / 0.1);
      } else if (distFront < 0.08) {
        const f = distFront / 0.08;
        w = streamW * (0.55 + (1 - f) * 1.2);
      } else {
        const mid = Math.max(0.35, 1 - u * 0.75);
        w = streamW * mid;
      }

      const sign = side === 0 ? 1 : -1;
      pts.push({ x: bx + px * w * sign, y: by + py * w * sign });
    }
  }
  return pts;
}

function drawStreamRibbon(sx, sy, cpx, cpy, dx, dy, tFront, cm, cl, cd, totalW) {
  if (tFront < 0.02) return;
  const pts = buildStreamPolygon(sx, sy, cpx, cpy, dx, dy, tFront, totalW);
  if (pts.length < 3) return;

  ctx.save();

  const p0 = bezierPt(0, sx, sy, cpx, cpy, dx, dy);
  const p1 = bezierPt(Math.min(tFront, 1), sx, sy, cpx, cpy, dx, dy);
  const grad = ctx.createLinearGradient(p0.x, p0.y, p1.x, p1.y);
  grad.addColorStop(0, cl);
  grad.addColorStop(0.4, cm);
  grad.addColorStop(1, cd);

  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.globalAlpha = 0.92;
  ctx.fill();

  const N = 20;
  ctx.beginPath();
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    if (u > tFront) break;
    const { x: bx, y: by } = bezierPt(u, sx, sy, cpx, cpy, dx, dy);
    const { x: tx, y: ty } = bezierTangent(u, sx, sy, cpx, cpy, dx, dy);
    const { x: px, y: py } = perp(tx, ty);
    let w;
    const df = tFront - u;
    if (u < 0.1) w = totalW * (2.2 - u / 0.1) * 0.55;
    else if (df < 0.08) w = totalW * (0.55 + (1 - df / 0.08) * 1.2) * 0.55;
    else w = totalW * Math.max(0.35, 1 - u * 0.75) * 0.55;
    if (i === 0) ctx.moveTo(bx + px * w * 0.6, by + py * w * 0.6);
    else ctx.lineTo(bx + px * w * 0.6, by + py * w * 0.6);
  }
  ctx.strokeStyle = cl;
  ctx.lineWidth = Math.max(0.8, totalW * 0.35);
  ctx.globalAlpha = 0.4;
  ctx.stroke();

  ctx.restore();
}

function startPourFX(fromEl, toEl, colorKey, count, onDone) {
  resizeCanvas();
  const ba = document.getElementById('boardArea').getBoundingClientRect();
  const tr = toEl.getBoundingClientRect();
  const fr = fromEl.getBoundingClientRect();
  const goRight = fr.left < tr.left;

  const cx = (fr.left + fr.right) / 2 - ba.left;
  const cy = (fr.top + fr.bottom) / 2 - ba.top;
  const rimLY = fr.top - ba.top - cy;
  const tiltRad = (34 * Math.PI / 180) * (goRight ? 1 : -1);
  const cosT = Math.cos(tiltRad);
  const sinT = Math.sin(tiltRad);
  const rotX = -rimLY * sinT;
  const rotY = rimLY * cosT;
  const halfW = (fr.right - fr.left) * 0.46;
  const lipX = cx + rotX + halfW * cosT * (goRight ? 1 : -1);
  const lipY = cy + rotY + halfW * sinT * (goRight ? 1 : -1);
  const destX = (tr.left + tr.right) / 2 - ba.left;
  const destY = tr.top - ba.top + 12;
  const dist = Math.hypot(destX - lipX, destY - lipY);
  const cpx = lipX + (destX - lipX) * 0.5;
  const cpy = Math.min(lipY, destY) - 18 - dist * 0.2;
  const duration = 340 + count * 60;
  const col = C[colorKey];

  pourParticles = [];
  emitter = {
    sx: lipX,
    sy: lipY,
    dx: destX,
    dy: destY,
    cpx,
    cpy,
    cm: col.m,
    cl: col.l,
    cd: col.d,
    elapsed: 0,
    duration,
    streamW: 4.5 + count * 0.4,
    splashDone: false,
  };

  if (pourAnim) cancelAnimationFrame(pourAnim);
  let lastTs = null;

  function frame(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(ts - lastTs, 32);
    lastTs = ts;
    emitter.elapsed += dt;

    ctx.clearRect(0, 0, pourCanvas.width, pourCanvas.height);
    const tFront = Math.min(emitter.elapsed / emitter.duration, 1);
    const streaming = emitter.elapsed < emitter.duration;

    if (streaming || tFront < 1) {
      drawStreamRibbon(emitter.sx, emitter.sy, emitter.cpx, emitter.cpy, emitter.dx, emitter.dy, tFront, emitter.cm, emitter.cl, emitter.cd, emitter.streamW);
    }

    if (streaming && Math.random() < 0.35) {
      const u = Math.random() * tFront;
      const pt = bezierPt(u, emitter.sx, emitter.sy, emitter.cpx, emitter.cpy, emitter.dx, emitter.dy);
      const tan = bezierTangent(u, emitter.sx, emitter.sy, emitter.cpx, emitter.cpy, emitter.dx, emitter.dy);
      const pv = perp(tan.x, tan.y);
      const side = Math.random() > 0.5 ? 1 : -1;
      const offW = emitter.streamW * (0.8 + Math.random() * 0.5);
      const speed = 0.4 + Math.random() * 0.9;
      const d = new Droplet(
        pt.x + pv.x * offW * side,
        pt.y + pv.y * offW * side,
        pv.x * speed * side + tan.x * 0.015,
        pv.y * speed * side + tan.y * 0.015,
        1.2 + Math.random() * 1.8,
        emitter.cm,
        emitter.cl,
        emitter.cd,
      );
      d.decay = 0.055 + Math.random() * 0.03;
      pourParticles.push(d);
    }

    if (!emitter.splashDone && tFront > 0.88) {
      emitter.splashDone = true;
      spawnLandingFX(emitter.dx, emitter.dy, emitter.cm, emitter.cl, emitter.cd);
    }

    pourParticles = pourParticles.filter((p) => p.life > 0);
    for (const p of pourParticles) {
      p.update();
      p.draw(ctx);
    }

    const done = tFront >= 1 && pourParticles.length === 0;
    if (done) {
      ctx.clearRect(0, 0, pourCanvas.width, pourCanvas.height);
      pourAnim = null;
      if (onDone) onDone();
    } else {
      pourAnim = requestAnimationFrame(frame);
    }
  }

  pourAnim = requestAnimationFrame(frame);
}

function spawnLandingFX(lx, ly, cm, cl, cd) {
  const nDrops = 8 + Math.floor(Math.random() * 5);
  for (let i = 0; i < nDrops; i++) {
    const angle = Math.PI * 1.85 + i / nDrops * Math.PI * 0.3 + (Math.random() - 0.5) * 0.5;
    const isJet = i % 3 === 0;
    const speed = isJet ? 3.5 + Math.random() * 2 : 1.8 + Math.random() * 2.2;
    const sz = isJet ? 2.5 + Math.random() * 2 : 1.5 + Math.random() * 2.5;
    const d = new Droplet(lx + (Math.random() - 0.5) * 6, ly, Math.cos(angle) * speed, Math.sin(angle) * speed, sz, cm, cl, cd);
    d.decay = 0.025 + Math.random() * 0.018;
    d.grav = 0.28 + Math.random() * 0.1;
    d.isSplash = true;
    pourParticles.push(d);
  }

  for (let i = 0; i < 3; i++) {
    const ring = new CrownRing(lx, ly, cl);
    ring.maxR = 12 + i * 7 + Math.random() * 5;
    setTimeout(() => pourParticles.push(ring), i * 55);
  }
}

function spawnConfetti() {
  const cols = ['#E07A60', '#6EA882', '#6898C0', '#9E78B0', '#C0956A', '#CC7890', '#5AAFA0', '#7880B8'];
  for (let i = 0; i < 52; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    const sz = 6 + Math.random() * 8;
    p.style.cssText = `left:${10 + Math.random() * 80}vw;background:${cols[i % cols.length]};width:${sz}px;height:${sz}px;border-radius:${Math.random() > 0.5 ? '50%' : '3px'};animation-duration:${1.4 + Math.random() * 1.4}s;animation-delay:${Math.random() * 0.5}s;opacity:${0.7 + Math.random() * 0.3};`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 3200);
  }
}
