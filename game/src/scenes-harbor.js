// Lantern Harbor backdrop: dawn sky, striped lighthouse, pier posts and shimmering water.
import { paintSkyGradient, paintSunOrMoon, paintClouds, paintBirds, paintDistantHills, paintGround } from './backdrop-common.js';
import { PANEL_W, HORIZON_Y } from './scene-layout.js';

export function drawHarborBackdrop(ctx, world, rng, t) {
  paintSkyGradient(ctx, world);
  paintSunOrMoon(ctx, 478, 86, 34, false);
  paintClouds(ctx, rng, t, 'rgba(255,244,224,0.85)');
  paintBirds(ctx, rng, t, 'rgba(30,50,80,0.8)');
  paintDistantHills(ctx, world, rng, false);
  // Striped lighthouse on the left headland.
  const lx = 58, base = HORIZON_Y + 6;
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 ? '#e84a5f' : '#fdf6e3';
    ctx.fillRect(lx - 17 + i * 1.6, base - 34 - i * 30, 34 - i * 3.2, 30);
  }
  ctx.fillStyle = '#2c3468'; ctx.fillRect(lx - 13, base - 196, 26, 14);
  ctx.beginPath(); ctx.arc(lx, base - 189, 8, 0, Math.PI * 2);
  ctx.fillStyle = '#ffe9a3'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(lx - 16, base - 196); ctx.lineTo(lx + 16, base - 196);
  ctx.lineTo(lx, base - 222); ctx.closePath(); ctx.fillStyle = '#2c3468'; ctx.fill();
  paintGround(ctx, world, rng, 'waves');
  // Pier posts marching into the water.
  ctx.fillStyle = '#4a3423';
  for (let i = 0; i < 7; i++) ctx.fillRect(26 + i * 86, HORIZON_Y + 40 + (i % 2) * 9, 9, 46);
  ctx.fillRect(0, HORIZON_Y + 38, PANEL_W, 7);
  // Sun glitter path on the water.
  ctx.fillStyle = 'rgba(255,224,150,0.5)';
  for (let i = 0; i < 16; i++) {
    const y = HORIZON_Y + 24 + i * 12;
    ctx.fillRect(478 - 12 - i * 2 + Math.sin(t * 2 + i) * 7, y, 24 + i * 4, 3.4);
  }
}
