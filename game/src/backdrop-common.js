// Shared backdrop painting: gradient skies, sun and moon, drifting clouds, birds,
// distant hills and textured ground that every world scene is layered over.
import { PANEL_W, PANEL_H, HORIZON_Y } from './scene-layout.js';

export function paintSkyGradient(ctx, world) {
  const g = ctx.createLinearGradient(0, 0, 0, HORIZON_Y + 40);
  g.addColorStop(0, world.sky[0]); g.addColorStop(0.62, world.sky[1]); g.addColorStop(1, world.sky[2]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function paintSunOrMoon(ctx, x, y, r, isMoon) {
  const glow = ctx.createRadialGradient(x, y, 4, x, y, r * 3.1);
  glow.addColorStop(0, isMoon ? 'rgba(230,238,255,0.75)' : 'rgba(255,222,140,0.85)');
  glow.addColorStop(1, 'rgba(255,222,140,0)');
  ctx.beginPath(); ctx.arc(x, y, r * 3.1, 0, Math.PI * 2); ctx.fillStyle = glow; ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = isMoon ? '#f2f5ff' : '#ffdf8e'; ctx.fill();
  if (isMoon) {
    ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.2, r * 0.16, 0, Math.PI * 2);
    ctx.fillStyle = '#d5ddef'; ctx.fill();
    ctx.beginPath(); ctx.arc(x + r * 0.3, y + r * 0.35, r * 0.12, 0, Math.PI * 2); ctx.fill();
  }
}

export function paintStars(ctx, rng, count, alpha) {
  ctx.fillStyle = `rgba(255,255,255,${alpha})`;
  for (let i = 0; i < count; i++) {
    const x = rng.range(6, PANEL_W - 6), y = rng.range(8, 210), r = rng.range(0.8, 2.2);
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
}

export function paintClouds(ctx, rng, t, tint) {
  ctx.fillStyle = tint;
  for (let i = 0; i < 6; i++) {
    const baseX = rng.range(0, PANEL_W), y = rng.range(26, 150), s = rng.range(22, 44);
    const x = ((baseX + t * 6) % (PANEL_W + 160)) - 80;
    for (const [dx, dy, r] of [[0, 0, 1], [-0.9, 0.18, 0.7], [0.9, 0.16, 0.75], [0.2, -0.32, 0.72]]) {
      ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s * 0.55, 0, Math.PI * 2); ctx.fill();
    }
  }
}

export function paintBirds(ctx, rng, t, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const x = rng.range(40, PANEL_W - 40) + Math.sin(t * 0.7 + i) * 8;
    const y = rng.range(50, 170) + Math.cos(t * 0.9 + i * 2) * 4;
    const flap = 5 + Math.sin(t * 6 + i * 1.7) * 3;
    ctx.beginPath();
    ctx.moveTo(x - 11, y - flap); ctx.quadraticCurveTo(x - 4, y + 3, x, y);
    ctx.quadraticCurveTo(x + 4, y + 3, x + 11, y - flap);
    ctx.stroke();
  }
}

export function paintDistantHills(ctx, world, rng, pineSilhouettes) {
  ctx.beginPath(); ctx.moveTo(0, HORIZON_Y);
  for (let x = 0; x <= PANEL_W; x += 74) ctx.lineTo(x, HORIZON_Y - 46 - rng.range(0, 58));
  ctx.lineTo(PANEL_W, HORIZON_Y); ctx.closePath();
  ctx.fillStyle = world.far; ctx.globalAlpha = 0.75; ctx.fill(); ctx.globalAlpha = 1;
  if (pineSilhouettes) {
    ctx.fillStyle = world.far;
    for (let i = 0; i < 16; i++) {
      const x = rng.range(8, PANEL_W - 8), h = rng.range(26, 52), y = HORIZON_Y + rng.range(-4, 6);
      ctx.beginPath(); ctx.moveTo(x - h * 0.24, y); ctx.lineTo(x + h * 0.24, y);
      ctx.lineTo(x, y - h); ctx.closePath(); ctx.fill();
    }
  }
}

export function paintGround(ctx, world, rng, texture) {
  const g = ctx.createLinearGradient(0, HORIZON_Y, 0, PANEL_H);
  g.addColorStop(0, world.ground); g.addColorStop(1, world.ground2);
  ctx.fillStyle = g; ctx.fillRect(0, HORIZON_Y, PANEL_W, PANEL_H - HORIZON_Y);
  if (texture === 'waves') {
    ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 2.4;
    for (let i = 0; i < 34; i++) {
      const x = rng.range(10, PANEL_W - 40), y = rng.range(HORIZON_Y + 14, PANEL_H - 12);
      ctx.beginPath(); ctx.arc(x, y, rng.range(9, 18), Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
    }
  } else if (texture === 'grass') {
    ctx.strokeStyle = 'rgba(20,70,30,0.55)'; ctx.lineWidth = 2;
    for (let i = 0; i < 90; i++) {
      const x = rng.range(4, PANEL_W - 4), y = rng.range(HORIZON_Y + 16, PANEL_H - 6);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3, y - 9);
      ctx.moveTo(x + 4, y); ctx.lineTo(x + 7, y - 8); ctx.stroke();
    }
  } else if (texture === 'snow') {
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (let i = 0; i < 70; i++) {
      ctx.beginPath();
      ctx.arc(rng.range(4, PANEL_W - 4), rng.range(HORIZON_Y + 10, PANEL_H - 6), rng.range(1.4, 3), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (texture === 'stones') {
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    for (let i = 0; i < 46; i++) {
      ctx.beginPath();
      ctx.ellipse(rng.range(8, PANEL_W - 8), rng.range(HORIZON_Y + 14, PANEL_H - 8),
        rng.range(6, 15), rng.range(3, 6), 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Winding path stones toward the viewer in every world.
  ctx.fillStyle = 'rgba(255,246,220,0.28)';
  for (let i = 0; i < 6; i++) {
    const y = HORIZON_Y + 26 + i * 34, x = PANEL_W / 2 + Math.sin(i * 1.15) * 58;
    ctx.beginPath(); ctx.ellipse(x, y, 26 + i * 6, 8 + i * 2, 0, 0, Math.PI * 2); ctx.fill();
  }
}
