// Clockwork Garden backdrop: bright sky, hedge maze arcs, gearwheel ornaments and butterflies.
import { paintSkyGradient, paintSunOrMoon, paintClouds, paintBirds, paintDistantHills, paintGround } from './backdrop-common.js';
import { PANEL_W, HORIZON_Y } from './scene-layout.js';

export function drawGardenBackdrop(ctx, world, rng, t) {
  paintSkyGradient(ctx, world);
  paintSunOrMoon(ctx, 84, 78, 33, false);
  paintClouds(ctx, rng, t, 'rgba(255,255,255,0.92)');
  paintBirds(ctx, rng, t, 'rgba(40,80,110,0.75)');
  paintDistantHills(ctx, world, rng, false);
  // Brass gearwheels half-buried along the hedge line.
  for (const [gx, gr] of [[492, 42], [548, 28], [52, 30]]) {
    ctx.save(); ctx.translate(gx, HORIZON_Y - 8); ctx.rotate(t * 0.16 + gx);
    ctx.fillStyle = '#c9973f';
    for (let i = 0; i < 9; i++) {
      ctx.save(); ctx.rotate(i / 9 * Math.PI * 2);
      ctx.fillRect(-5, -gr - 9, 10, 13); ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, gr, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, gr * 0.42, 0, Math.PI * 2);
    ctx.fillStyle = world.sky[1]; ctx.fill();
    ctx.restore();
  }
  paintGround(ctx, world, rng, 'grass');
  // Hedge arcs of the rose maze.
  ctx.strokeStyle = 'rgba(30,92,46,0.85)'; ctx.lineWidth = 15; ctx.lineCap = 'round';
  for (const [hx, hy, hr] of [[118, 392, 74], [478, 398, 82], [298, 452, 96]]) {
    ctx.beginPath(); ctx.arc(hx, hy, hr, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  }
  // Butterflies fluttering between the beds.
  for (let i = 0; i < 6; i++) {
    const bx = rng.range(50, PANEL_W - 50) + Math.sin(t * 1.3 + i * 2.1) * 20;
    const by = rng.range(210, 360) + Math.cos(t * 1.9 + i) * 12;
    const flap = 0.45 + Math.abs(Math.sin(t * 11 + i * 1.4)) * 0.55;
    ctx.fillStyle = ['#ff9ecb', '#ffd166', '#9b5de5'][i % 3];
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(bx + dir * 8 * flap, by, 9 * flap, 6, dir * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#333'; ctx.fillRect(bx - 1.6, by - 6, 3.2, 12);
  }
}
