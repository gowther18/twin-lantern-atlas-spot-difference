// Firefly Forest backdrop: deep green canopy light, pine silhouettes and drifting fireflies.
import { paintSkyGradient, paintSunOrMoon, paintClouds, paintDistantHills, paintGround } from './backdrop-common.js';
import { PANEL_W, PANEL_H, HORIZON_Y } from './scene-layout.js';

export function drawForestBackdrop(ctx, world, rng, t) {
  paintSkyGradient(ctx, world);
  paintSunOrMoon(ctx, 96, 74, 27, true);
  paintClouds(ctx, rng, t, 'rgba(220,245,215,0.35)');
  paintDistantHills(ctx, world, rng, true);
  // Canopy blobs framing the top corners.
  ctx.fillStyle = 'rgba(18,52,34,0.92)';
  for (const [x, y, r] of [[-10, -16, 96], [86, -34, 80], [PANEL_W + 8, -14, 102], [PANEL_W - 88, -38, 78]]) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  paintGround(ctx, world, rng, 'grass');
  // Brook ribbon across the clearing.
  ctx.beginPath();
  ctx.moveTo(0, PANEL_H - 58);
  ctx.bezierCurveTo(160, PANEL_H - 96, 380, PANEL_H - 24, PANEL_W, PANEL_H - 70);
  ctx.lineTo(PANEL_W, PANEL_H); ctx.lineTo(0, PANEL_H); ctx.closePath();
  ctx.fillStyle = 'rgba(120,200,230,0.55)'; ctx.fill();
  // Fireflies wandering on sine paths.
  for (let i = 0; i < 26; i++) {
    const bx = rng.range(14, PANEL_W - 14), by = rng.range(120, HORIZON_Y + 130);
    const x = bx + Math.sin(t * 0.9 + i * 2.4) * 12, y = by + Math.cos(t * 1.2 + i) * 8;
    const glow = ctx.createRadialGradient(x, y, 1, x, y, 11);
    glow.addColorStop(0, 'rgba(255,244,160,0.95)'); glow.addColorStop(1, 'rgba(255,244,160,0)');
    ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.fillStyle = glow; ctx.fill();
  }
}
