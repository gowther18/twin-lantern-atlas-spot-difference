// Winter Village backdrop: aurora ribbons, snowy pines, chapel spire and falling snow.
import { paintSkyGradient, paintSunOrMoon, paintStars, paintDistantHills, paintGround } from './backdrop-common.js';
import { PANEL_W, PANEL_H, HORIZON_Y } from './scene-layout.js';

export function drawWinterBackdrop(ctx, world, rng, t) {
  paintSkyGradient(ctx, world);
  paintStars(ctx, rng, 90, 0.8);
  // Aurora ribbons rippling across the sky.
  for (const [baseY, color] of [[64, 'rgba(90,255,190,0.30)'], [98, 'rgba(140,170,255,0.24)'], [132, 'rgba(255,150,220,0.16)']]) {
    ctx.beginPath(); ctx.moveTo(0, baseY);
    for (let x = 0; x <= PANEL_W; x += 32)
      ctx.lineTo(x, baseY + Math.sin(x * 0.016 + t * 0.7 + baseY) * 17);
    for (let x = PANEL_W; x >= 0; x -= 32)
      ctx.lineTo(x, baseY + 40 + Math.sin(x * 0.016 + t * 0.7 + baseY) * 17);
    ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  }
  paintSunOrMoon(ctx, 512, 74, 27, true);
  paintDistantHills(ctx, world, rng, true);
  // Chapel with a tall spire on the right.
  const cx = 512, base = HORIZON_Y + 8;
  ctx.fillStyle = '#7a4a52'; ctx.fillRect(cx - 34, base - 66, 68, 70);
  ctx.beginPath(); ctx.moveTo(cx - 42, base - 66); ctx.lineTo(cx + 42, base - 66);
  ctx.lineTo(cx, base - 104); ctx.closePath(); ctx.fillStyle = '#eef6fc'; ctx.fill();
  ctx.fillStyle = '#7a4a52'; ctx.fillRect(cx - 11, base - 142, 22, 52);
  ctx.beginPath(); ctx.moveTo(cx - 16, base - 142); ctx.lineTo(cx + 16, base - 142);
  ctx.lineTo(cx, base - 196); ctx.closePath(); ctx.fillStyle = '#33507e'; ctx.fill();
  ctx.fillStyle = '#ffe9a3'; ctx.fillRect(cx - 7, base - 52, 14, 24);
  ctx.beginPath(); ctx.arc(cx, base - 202, 4.5, 0, Math.PI * 2); ctx.fill();
  paintGround(ctx, world, rng, 'snow');
  // Falling snow, same seeded flakes in both panels.
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  for (let i = 0; i < 80; i++) {
    const fx = rng.range(0, PANEL_W), fy = rng.range(0, PANEL_H);
    const x = fx + Math.sin(t * 1.1 + i) * 9;
    const y = (fy + t * 26) % PANEL_H;
    ctx.beginPath(); ctx.arc(x, y, rng.range(1.3, 3), 0, Math.PI * 2); ctx.fill();
  }
}
