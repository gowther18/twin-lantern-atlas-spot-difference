// Twin Lantern Atlas boot and frame renderer: wires state, input, sound and screens,
// draws the twin panels with markers, and supports ?shot= states for screenshots.
import { createGame, startScene, markGuess, useHint, tickGame, remainingCount } from './game-state.js';
import { SCENES } from './scene-catalog.js';
import { MODES, modeById } from './modes.js';
import { drawScenePanel } from './scene-renderer.js';
import { drawFoundMarker, drawWrongCross, drawHintBeacon, drawSparkleBurst } from './markers-found.js';
import { drawTitleBar, drawStatusStrip, drawMessageBanner } from './hud-counter.js';
import { drawLevelMap } from './level-map.js';
import { drawMagnifierLens } from './hints-magnifier.js';
import { attachMouseInput } from './input-mouse.js';
import { attachKeyboardInput, drawKeyboardReticle } from './input-keyboard.js';
import { PANELS, BUTTONS, roundRectPath } from './layout-ui.js';
import {
  playFindChime, playWrongBuzz, playHintChime, playClickTick, playWinFanfare,
  setMuted, isMuted,
} from './audio-sfx.js';

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const game = createGame();
const params = new URLSearchParams(location.search);

const OVERLAY_BUTTONS = [
  { id: 'primary', x: 365, y: 452, w: 180, h: 56 },
  { id: 'replay', x: 550, y: 452, w: 180, h: 56 },
  { id: 'map', x: 735, y: 452, w: 180, h: 56 },
];

const actions = {
  mark(panel, sx, sy) {
    const before = remainingCount(game);
    const result = markGuess(game, panel, sx, sy);
    if (result === 'found') {
      playFindChime(game.combo);
      if (before === 1) playWinFanfare();
    } else if (result === 'wrong') playWrongBuzz();
    return result;
  },
  button(id) {
    playClickTick();
    if (id === 'hint') { if (useHint(game) >= 0) playHintChime(); }
    else if (id === 'lens') game.lensOn = !game.lensOn;
    else if (id === 'map') game.screen = 'map';
    else if (id === 'pause') { if (!game.finished && !game.failed) game.paused = !game.paused; }
    else if (id === 'sound') setMuted(!isMuted());
    else if (id === 'prev') startScene(game, (game.sceneIndex + SCENES.length - 1) % SCENES.length);
    else if (id === 'next') startScene(game, (game.sceneIndex + 1) % SCENES.length);
    else if (id === 'mode') {
      const i = MODES.findIndex((m) => m.id === game.modeId);
      startScene(game, game.sceneIndex, MODES[(i + 1) % MODES.length].id);
    }
  },
  selectScene(sceneIndex) {
    if (sceneIndex + 1 > game.progress.unlocked && !params.has('shot')) {
      game.message = 'That plate is still locked.';
      return;
    }
    playClickTick();
    startScene(game, sceneIndex, game.modeId);
  },
  setMode(modeId) {
    playClickTick();
    startScene(game, game.sceneIndex, modeId);
    game.screen = 'map';
  },
  setModeByIndex(i) { actions.setMode(MODES[i].id); },
  mapMove(delta) {
    game.sceneIndex = Math.max(0, Math.min(SCENES.length - 1, game.sceneIndex + delta));
  },
  closeMap() { game.screen = 'play'; },
  jumpWorld(worldIndex) { startScene(game, worldIndex * 4); },
  overlayClick(x, y) {
    const hit = OVERLAY_BUTTONS.find((b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h);
    if (!hit) return;
    playClickTick();
    if (hit.id === 'map') { game.paused = false; game.screen = 'map'; }
    else if (hit.id === 'replay') startScene(game, game.sceneIndex);
    else if (game.paused) game.paused = false;
    else if (game.failed) startScene(game, game.sceneIndex);
    else startScene(game, (game.sceneIndex + 1) % SCENES.length);
  },
};

function drawPanelFrame(panelIndex) {
  const p = PANELS[panelIndex];
  ctx.save();
  roundRectPath(ctx, p.x, p.y, p.w, p.h, 14);
  ctx.clip();
  ctx.translate(p.x, p.y);
  drawScenePanel(ctx, game.scene, game.layout, game.differences,
    panelIndex === 0 ? 'left' : 'right', game.t);
  for (const i of game.found) {
    const d = game.differences[i];
    const pop = Math.max(0, 1 - (game.t - (game.foundAt.get(i) ?? game.t)) * 2.4);
    drawFoundMarker(ctx, d.x, d.y, d.radius, pop);
  }
  if (game.hintTarget >= 0) {
    const d = game.differences[game.hintTarget];
    drawHintBeacon(ctx, d.x, d.y, game.t);
  }
  for (const m of game.wrongMarks) {
    if (m.panel === panelIndex) drawWrongCross(ctx, m.x, m.y, (game.t - m.at) / 0.9);
  }
  for (const b of game.bursts) drawSparkleBurst(ctx, b.x, b.y, (game.t - b.at) / 0.85);
  ctx.restore();
  roundRectPath(ctx, p.x, p.y, p.w, p.h, 14);
  ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 5; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,246,216,0.85)'; ctx.lineWidth = 1.6; ctx.stroke();
  // Picture label chip.
  const label = panelIndex === 0 ? '◀ LEFT PICTURE' : 'RIGHT PICTURE ▶';
  ctx.font = 'bold 16px Georgia, serif';
  const w = ctx.measureText(label).width + 26;
  roundRectPath(ctx, p.x + 12, p.y + 12, w, 30, 15);
  ctx.fillStyle = 'rgba(16,24,48,0.82)'; ctx.fill();
  ctx.strokeStyle = '#ffd977'; ctx.lineWidth = 2; ctx.stroke();
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffe9a3';
  ctx.fillText(label, p.x + 25, p.y + 33);
}

function drawControlBar() {
  ctx.fillStyle = '#101a33';
  ctx.fillRect(0, 624, 1280, 96);
  for (const b of BUTTONS) {
    let label = b.label;
    if (b.id === 'mode') label = `${modeById(game.modeId).icon} ${modeById(game.modeId).name} ▸`;
    if (b.id === 'sound') label = isMuted() ? '🔇 Muted' : '🔊 Sound';
    if (b.id === 'pause') label = game.paused ? '▶ Resume' : '⏸ Pause';
    if (b.id === 'lens') label = game.lensOn ? '🔍 Lens ON' : '🔍 Lens (M)';
    if (b.id === 'hint') label = `💡 Hint ×${game.modeId === 'zen' ? '∞' : game.hintsLeft} (H)`;
    const active = (b.id === 'lens' && game.lensOn) || (b.id === 'pause' && game.paused);
    roundRectPath(ctx, b.x, b.y, b.w, b.h, 13);
    ctx.fillStyle = active ? '#7a4a00' : '#22335c';
    ctx.fill();
    ctx.strokeStyle = active ? '#ffd977' : 'rgba(255,255,255,0.35)';
    ctx.lineWidth = active ? 3.4 : 2; ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 19px Georgia, serif';
    ctx.fillText(label, b.x + b.w / 2, b.y + 34);
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = '#9fc3e8';
  ctx.font = '16px Georgia, serif';
  ctx.fillText(
    'Click either picture to mark a difference · Arrows/WASD move reticle · Enter marks · Tab switches picture · H hint · M lens · 1–6 worlds · Esc pause',
    640, 704);
}

function drawOverlay() {
  if (!game.paused && !game.finished && !game.failed) return;
  ctx.fillStyle = 'rgba(10,16,36,0.72)';
  ctx.fillRect(0, 96, 1280, 528);
  roundRectPath(ctx, 340, 196, 600, 340, 22);
  ctx.fillStyle = '#1b2a4d'; ctx.fill();
  ctx.strokeStyle = '#ffd977'; ctx.lineWidth = 4; ctx.stroke();
  ctx.textAlign = 'center';
  let title = '⏸ Paused';
  let lines = ['The lanterns wait for you.'];
  let primary = '▶ Resume';
  if (game.finished) {
    title = '🎉 Scene Cleared!';
    lines = [
      `${'★'.repeat(game.stars)}${'☆'.repeat(3 - game.stars)}  ${game.stars} star${game.stars > 1 ? 's' : ''}`,
      `Score ${game.score} · Best combo x${game.bestCombo}`,
      `Mistakes ${game.mistakes} · Hints used ${game.hintsUsed}`,
    ];
    primary = 'Next Scene ▶';
  } else if (game.failed) {
    title = '⏱ Time Up!';
    lines = [`You found ${game.found.size} of ${game.differences.length} differences.`,
      `${remainingCount(game)} were still hiding.`];
    primary = '↻ Try Again';
  }
  ctx.fillStyle = '#ffd977';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.fillText(title, 640, 272);
  ctx.fillStyle = '#ffffff';
  ctx.font = '23px Georgia, serif';
  lines.forEach((line, i) => ctx.fillText(line, 640, 326 + i * 38));
  const labels = [primary, '↻ Replay', '🗺 Atlas Map'];
  OVERLAY_BUTTONS.forEach((b, i) => {
    roundRectPath(ctx, b.x, b.y, b.w, b.h, 14);
    ctx.fillStyle = i === 0 ? '#2a9d5f' : '#22335c';
    ctx.fill();
    ctx.strokeStyle = '#ffd977'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 21px Georgia, serif';
    ctx.fillText(labels[i], b.x + b.w / 2, b.y + 37);
  });
}

function drawFrame() {
  ctx.fillStyle = '#101a33';
  ctx.fillRect(0, 0, 1280, 720);
  if (game.screen === 'map') {
    drawLevelMap(ctx, game);
    return;
  }
  drawTitleBar(ctx, game);
  drawPanelFrame(0);
  drawPanelFrame(1);
  drawStatusStrip(ctx, game);
  drawControlBar();
  drawMagnifierLens(ctx, game);
  if (game.cursor.visible) drawKeyboardReticle(ctx, game, PANELS[game.cursor.panel]);
  drawMessageBanner(ctx, game);
  drawOverlay();
}

function applyShotState(shot) {
  game.shotFrozen = true;
  game.t = 2.4;
  const presetFound = (count) => {
    for (let i = 0; i < count; i++) {
      game.found.add(i);
      game.foundAt.set(i, game.t - 2);
    }
    game.message = '';
    game.messageUntil = 0;
  };
  if (shot === 'cover') {
    startScene(game, 3, 'classic');
    presetFound(4);
    game.elapsed = 47; game.score = 890; game.combo = 3; game.hintsLeft = 2; game.mistakes = 1;
    game.cursor = { panel: 1, x: 430, y: 300, visible: true };
  } else if (shot === 'map') {
    startScene(game, 3, 'classic');
    game.progress.unlocked = 24;
    game.progress.stars = { 0: 3, 1: 3, 2: 2, 3: 2, 4: 3, 5: 2, 6: 1, 8: 3, 9: 2, 12: 2, 16: 1 };
    game.screen = 'map';
  } else if (shot === 'rush') {
    startScene(game, 23, 'rush');
    presetFound(4);
    game.timeLeft = 37; game.score = 1240; game.combo = 4; game.hintsLeft = 1; game.mistakes = 2;
    game.message = '⏱ Timed Rush — each find adds +8s!';
    game.messageUntil = game.t + 10;
  } else if (shot === 'lens') {
    startScene(game, 18, 'classic');
    presetFound(3);
    game.elapsed = 64; game.score = 720; game.combo = 2; game.hintsLeft = 3;
    const targetIndex = game.differences.findIndex((d, i) => i >= 3 && d.kind !== 'missing' && d.kind !== 'extra');
    const target = game.differences[targetIndex >= 0 ? targetIndex : 4];
    game.lensOn = true;
    game.mouse = { x: PANELS[1].x + target.x, y: PANELS[1].y + target.y, panel: 1, sx: target.x, sy: target.y };
    game.hintTarget = game.differences.findIndex((d, i) => i >= 3 && i !== targetIndex);
    game.hintUntil = game.t + 10;
  } else {
    const sceneIndex = Number(params.get('scene') || 0);
    startScene(game, sceneIndex, params.get('mode') || 'classic');
    presetFound(Number(params.get('found') || 0));
    if (params.get('screen') === 'map') game.screen = 'map';
  }
}

function runAutotest() {
  const results = [];
  startScene(game, 0, 'classic');
  const d0 = game.differences[0];
  results.push(`click-find:${actions.mark(1, d0.x, d0.y)}`);
  let wrongPoint = { x: 20, y: 20 };
  outer: for (let x = 20; x < 580; x += 40) {
    for (let y = 20; y < 480; y += 40) {
      if (game.differences.every((d) => Math.hypot(d.x - x, d.y - y) > 70)) {
        wrongPoint = { x, y }; break outer;
      }
    }
  }
  results.push(`wrong-click:${actions.mark(0, wrongPoint.x, wrongPoint.y)}`);
  results.push(`hint:${useHint(game) >= 0 ? 'shown' : 'none'}`);
  const d1 = game.differences.find((d, i) => !game.found.has(i));
  game.cursor = { panel: 0, x: d1.x, y: d1.y, visible: true };
  canvas.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  results.push(`keyboard-find:found=${game.found.size}`);
  results.push(`remaining:${remainingCount(game)}/${game.differences.length}`);
  startScene(game, 23, 'rush');
  results.push(`rush-timer:${game.timeLeft}`);
  game.screen = 'map';
  results.push(`scenes:${SCENES.length}`);
  results.push(`total-differences:${SCENES.reduce((s, x) => s + x.differences, 0)}`);
  const out = document.getElementById('test-output');
  out.hidden = false;
  out.textContent = `AUTOTEST ${results.join(' ')}`;
  document.title = `AUTOTEST ${results.join(' ')}`;
}

const shot = params.get('shot');
if (shot) applyShotState(shot);
else if (params.has('autotest')) { startScene(game, 0, 'classic'); }
else startScene(game, 0, 'classic');

attachMouseInput(canvas, game, actions);
attachKeyboardInput(canvas, game, actions);
if (params.has('autotest')) runAutotest();
window.TwinLanternAtlas = { game, actions, startScene };

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!game.shotFrozen) tickGame(game, dt);
  drawFrame();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
canvas.focus();
