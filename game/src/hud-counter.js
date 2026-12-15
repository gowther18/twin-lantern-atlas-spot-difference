// Heads-up display: game title with honest content counts, the big remaining counter,
// found progress pips, timer bar, score, combo flame and hint lanterns.
import { TOTAL_SCENES, TOTAL_DIFFERENCES, TOTAL_WORLDS } from './scene-catalog.js';
import { MODES, modeById } from './modes.js';
import { remainingCount } from './game-state.js';
import { formatClock } from './scoring-stars.js';
import { roundRectPath } from './layout-ui.js';

export function drawTitleBar(ctx, game) {
  ctx.fillStyle = '#16223f';
  ctx.fillRect(0, 0, 1280, 96);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(0, 94, 1280, 3);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffd977';
  ctx.font = 'bold 37px Georgia, serif';
  ctx.fillText('🏮 Twin Lantern Atlas', 24, 44);
  ctx.fillStyle = '#cfe0f5';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText(
    `Spot the Difference · ${TOTAL_SCENES} scenes · ${TOTAL_DIFFERENCES} differences · ${MODES.length} modes · ${TOTAL_WORLDS} worlds`,
    26, 76);
  // Scene name + mode in the middle.
  const mode = modeById(game.modeId);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 23px Georgia, serif';
  ctx.fillText(`${game.scene.worldName} — ${game.scene.name}`, 724, 40);
  ctx.fillStyle = '#9fc3e8';
  ctx.font = '18px Georgia, serif';
  ctx.fillText(`${mode.icon} ${mode.name} mode · Scene ${game.scene.index + 1} of ${TOTAL_SCENES}`, 724, 70);
  drawRemainingCounter(ctx, game);
}

export function drawRemainingCounter(ctx, game) {
  const left = remainingCount(game);
  const found = game.found.size;
  const total = game.differences.length;
  roundRectPath(ctx, 1052, 10, 204, 76, 16);
  ctx.fillStyle = left === 0 ? '#2a9d5f' : '#e84a5f';
  ctx.fill();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillText(left === 0 ? '✓ ALL FOUND' : `${left} LEFT`, 1154, 52);
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText(`found ${found} of ${total}`, 1154, 76);
}

export function drawStatusStrip(ctx, game) {
  // Thin strip between panels and buttons: timer, score, combo, hints, message, pips.
  const mode = modeById(game.modeId);
  ctx.fillStyle = '#101a33';
  ctx.fillRect(0, 606, 1280, 18);
  ctx.textAlign = 'left';
  ctx.font = 'bold 16px Georgia, serif';
  let clockText = '🍃 no clock';
  if (mode.timer === 'up') clockText = `⏱ ${formatClock(game.elapsed)}`;
  if (mode.timer === 'down') clockText = `⏱ ${formatClock(game.timeLeft)} left`;
  ctx.fillStyle = mode.timer === 'down' && game.timeLeft < 15 ? '#ff8a94' : '#ffd977';
  ctx.fillText(clockText, 26, 620);
  ctx.fillStyle = '#ffffff';
  ctx.fillText(`★ Score ${game.score}`, 190, 620);
  if (game.combo >= 2) {
    ctx.fillStyle = '#ffb347';
    ctx.fillText(`🔥 Combo x${game.combo}`, 340, 620);
  }
  ctx.fillStyle = '#cfe0f5';
  const hints = mode.id === 'zen' ? '💡 hints ∞' : `💡 hints ${game.hintsLeft}`;
  ctx.fillText(hints, 500, 620);
  ctx.fillText(`✗ mistakes ${game.mistakes}`, 640, 620);
  // Progress pips, one per difference.
  const total = game.differences.length;
  for (let i = 0; i < total; i++) {
    const x = 1010 + i * 30;
    ctx.beginPath(); ctx.arc(x, 614, 8, 0, Math.PI * 2);
    ctx.fillStyle = game.found.has(i) ? '#2a9d5f' : '#3a4a73';
    ctx.fill();
    ctx.strokeStyle = '#ffd977'; ctx.lineWidth = 2; ctx.stroke();
    if (game.found.has(i)) {
      ctx.fillStyle = '#fff'; ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText('✓', x, 618); ctx.textAlign = 'left'; ctx.font = 'bold 16px Georgia, serif';
    }
  }
  if (mode.timer === 'down') {
    const frac = Math.max(0, Math.min(1, game.timeLeft / (mode.startSeconds + 40)));
    ctx.fillStyle = '#3a4a73'; ctx.fillRect(0, 602, 1280, 5);
    ctx.fillStyle = game.timeLeft < 15 ? '#ff4d5e' : '#ffd166';
    ctx.fillRect(0, 602, 1280 * frac, 5);
  }
}

export function drawMessageBanner(ctx, game) {
  if (game.t > game.messageUntil || !game.message) return;
  ctx.font = 'bold 24px Georgia, serif';
  const w = ctx.measureText(game.message).width + 44;
  roundRectPath(ctx, 640 - w / 2, 112, w, 42, 21);
  ctx.fillStyle = 'rgba(16,24,48,0.88)';
  ctx.fill();
  ctx.strokeStyle = '#ffd977'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9a3';
  ctx.fillText(game.message, 640, 141);
}
