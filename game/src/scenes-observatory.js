// Star Observatory backdrop: dense starfield, milky-way band, comet and a great dome.
import { paintSkyGradient, paintSunOrMoon, paintStars, paintDistantHills, paintGround } from './backdrop-common.js';
import { PANEL_W, HORIZON_Y } from './scene-layout.js';

export function drawObservatoryBackdrop(ctx, world, rng, t) {
  paintSkyGradient(ctx, world);
  paintStars(ctx, rng, 170, 0.95);
  // Milky-way diagonal band of clustered faint stars.
  for (let i = 0; i < 110; i++) {
    const p = rng.next();
    const x = 40 + p * (PANEL_W - 80) + rng.range(-26, 26);
    const y = 226 - p * 196 + rng.range(-17, 17);
    ctx.beginPath(); ctx.arc(x, y, rng.range(0.7, 1.9), 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(205,215,255,0.55)'; ctx.fill();
  }
  paintSunOrMoon(ctx, 502, 80, 32, true);
  // Comet with a tapering tail.
  const cx = 150 + Math.sin(t * 0.24) * 26, cy = 84 + Math.cos(t * 0.24) * 9;
  const tail = ctx.createLinearGradient(cx, cy, cx - 128, cy - 44);
  tail.addColorStop(0, 'rgba(200,230,255,0.95)'); tail.addColorStop(1, 'rgba(200,230,255,0)');
  ctx.strokeStyle = tail; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 128, cy - 44); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, 6.5, 0, Math.PI * 2); ctx.fillStyle = '#eef6ff'; ctx.fill();
  paintDistantHills(ctx, world, rng, true);
  // Great observatory dome on the hill.
  const dx = 118, base = HORIZON_Y + 8;
  ctx.fillStyle = '#39406e'; ctx.fillRect(dx - 64, base - 74, 128, 78);
  ctx.beginPath(); ctx.arc(dx, base - 74, 64, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = '#6d74b8'; ctx.fill();
  ctx.save();
  ctx.translate(dx, base - 74); ctx.rotate(-0.7);
  ctx.fillStyle = '#161c40'; ctx.fillRect(-7, -70, 14, 70);
  ctx.restore();
  ctx.fillStyle = '#ffe9a3';
  for (const wx of [-42, -14, 14, 42]) ctx.fillRect(dx + wx - 6, base - 52, 12, 17);
  paintGround(ctx, world, rng, 'stones');
}
