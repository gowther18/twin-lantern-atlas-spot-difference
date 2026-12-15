// Magnifier lens: a 2.1x zoom circle that follows the mouse (or keyboard reticle)
// and redraws the scene inside it, so tiny differences can be inspected up close.
import { drawScenePanel } from './scene-renderer.js';
import { drawFoundMarker } from './markers-found.js';
import { PANELS } from './layout-ui.js';

export const LENS_RADIUS = 96;
export const LENS_ZOOM = 2.1;

export function drawMagnifierLens(ctx, game) {
  if (!game.lensOn || game.screen !== 'play') return;
  const panel = game.mouse.panel >= 0 ? game.mouse.panel : game.cursor.panel;
  const sx = game.mouse.panel >= 0 ? game.mouse.sx : game.cursor.x;
  const sy = game.mouse.panel >= 0 ? game.mouse.sy : game.cursor.y;
  const origin = PANELS[panel];
  const cx = origin.x + sx, cy = origin.y + sy;
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, LENS_RADIUS, 0, Math.PI * 2); ctx.clip();
  ctx.translate(cx, cy);
  ctx.scale(LENS_ZOOM, LENS_ZOOM);
  ctx.translate(-sx, -sy);
  drawScenePanel(ctx, game.scene, game.layout, game.differences, panel === 0 ? 'left' : 'right', game.t);
  for (const i of game.found) {
    const d = game.differences[i];
    drawFoundMarker(ctx, d.x, d.y, d.radius, 0);
  }
  ctx.restore();
  ctx.beginPath(); ctx.arc(cx, cy, LENS_RADIUS, 0, Math.PI * 2);
  ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 7; ctx.stroke();
  ctx.strokeStyle = '#fff6d8'; ctx.lineWidth = 2; ctx.stroke();
  // Lens handle.
  ctx.beginPath();
  ctx.moveTo(cx + LENS_RADIUS * 0.72, cy + LENS_RADIUS * 0.72);
  ctx.lineTo(cx + LENS_RADIUS * 1.12, cy + LENS_RADIUS * 1.12);
  ctx.strokeStyle = '#7a4a00'; ctx.lineWidth = 15; ctx.lineCap = 'round'; ctx.stroke();
  ctx.fillStyle = '#7a4a00';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('2.1×', cx, cy - LENS_RADIUS - 12);
}
