// Spice Market backdrop: dusk rooftops, domes, minaret and strings of festival bunting.
import { paintSkyGradient, paintSunOrMoon, paintStars, paintClouds, paintGround } from './backdrop-common.js';
import { PANEL_W, HORIZON_Y } from './scene-layout.js';

export function drawMarketBackdrop(ctx, world, rng, t) {
  paintSkyGradient(ctx, world);
  paintStars(ctx, rng, 42, 0.65);
  paintSunOrMoon(ctx, 500, 92, 30, false);
  paintClouds(ctx, rng, t, 'rgba(255,214,190,0.5)');
  // Rooftop skyline with domes.
  ctx.fillStyle = world.far;
  let x = -8;
  while (x < PANEL_W) {
    const w = rng.range(52, 96), h = rng.range(58, 118);
    ctx.fillRect(x, HORIZON_Y - h, w, h + 4);
    if (rng.chance(0.55)) {
      ctx.beginPath(); ctx.arc(x + w / 2, HORIZON_Y - h, w * 0.34, Math.PI, 0); ctx.fill();
      ctx.fillRect(x + w / 2 - 2, HORIZON_Y - h - w * 0.34 - 14, 4, 16);
    }
    ctx.fillStyle = 'rgba(255,233,163,0.9)';
    for (let wy = 0; wy < 3; wy++) for (let wx = 0; wx < 3; wx++)
      if (rng.chance(0.6)) ctx.fillRect(x + 9 + wx * (w - 18) / 3, HORIZON_Y - h + 14 + wy * 26, 8, 11);
    ctx.fillStyle = world.far;
    x += w + rng.range(2, 10);
  }
  // Slender minaret.
  ctx.fillStyle = '#5d2f52';
  ctx.fillRect(66, HORIZON_Y - 208, 20, 212);
  ctx.beginPath(); ctx.moveTo(58, HORIZON_Y - 208); ctx.lineTo(94, HORIZON_Y - 208);
  ctx.lineTo(76, HORIZON_Y - 248); ctx.closePath(); ctx.fill();
  ctx.fillRect(58, HORIZON_Y - 160, 36, 8);
  paintGround(ctx, world, rng, 'stones');
  // Bunting strings swaying over the stalls.
  const flags = ['#e84a5f', '#ffd166', '#2a9d8f', '#f28c28', '#9b5de5'];
  for (const [y0, sag] of [[118, 44], [168, 36]]) {
    ctx.strokeStyle = 'rgba(60,30,50,0.8)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(0, y0);
    ctx.quadraticCurveTo(PANEL_W / 2, y0 + sag * 2, PANEL_W, y0 - 12); ctx.stroke();
    for (let i = 0; i < 15; i++) {
      const p = (i + 0.5) / 15;
      const fx = p * PANEL_W;
      const fy = (1 - p) * (1 - p) * y0 + 2 * (1 - p) * p * (y0 + sag * 2) + p * p * (y0 - 12);
      ctx.beginPath(); ctx.moveTo(fx - 10, fy); ctx.lineTo(fx + 10, fy);
      ctx.lineTo(fx + Math.sin(t * 2 + i) * 3, fy + 24); ctx.closePath();
      ctx.fillStyle = flags[i % flags.length]; ctx.fill();
    }
  }
}
