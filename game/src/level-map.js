// Atlas level map: all 24 scenes grouped by their 6 worlds with lock, star and
// difference-count badges, plus the four mode cards. Click or arrow-key to choose.
import { SCENES, WORLDS } from './scene-catalog.js';
import { MODES } from './modes.js';
import { roundRectPath } from './layout-ui.js';

export const MAP_CARD = { w: 196, h: 86, gapX: 12, gapY: 12, x0: 24, y0: 148 };

export function mapCardRect(sceneIndex) {
  const col = Math.floor(sceneIndex / 4);
  const row = sceneIndex % 4;
  return {
    x: MAP_CARD.x0 + col * (MAP_CARD.w + MAP_CARD.gapX),
    y: MAP_CARD.y0 + row * (MAP_CARD.h + MAP_CARD.gapY),
    w: MAP_CARD.w, h: MAP_CARD.h,
  };
}

export function mapSceneAtPoint(x, y) {
  for (const scene of SCENES) {
    const r = mapCardRect(scene.index);
    if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return scene.index;
  }
  return -1;
}

export function modeCardRect(i) {
  return { x: 24 + i * 312, y: 584, w: 296, h: 112 };
}

export function modeAtPoint(x, y) {
  for (let i = 0; i < MODES.length; i++) {
    const r = modeCardRect(i);
    if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return MODES[i].id;
  }
  return null;
}

export function drawLevelMap(ctx, game) {
  ctx.fillStyle = '#16223f';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffd977';
  ctx.font = 'bold 38px Georgia, serif';
  ctx.fillText('🗺 Twin Lantern Atlas — 24 scenes · 180 differences', 24, 52);
  ctx.fillStyle = '#cfe0f5';
  ctx.font = '19px Georgia, serif';
  ctx.fillText('Pick a scene card, then a mode below. Clear a scene to unlock the next plate.', 26, 84);
  const totalStars = Object.values(game.progress.stars).reduce((a, b) => a + b, 0);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffd977';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText(`★ ${totalStars} / 72 stars`, 1256, 52);
  ctx.textAlign = 'left';
  for (const world of WORLDS) {
    const first = SCENES.find((s) => s.world === world.id);
    const r = mapCardRect(first.index);
    ctx.fillStyle = world.accent;
    ctx.font = 'bold 17px Georgia, serif';
    ctx.fillText(`${world.icon} ${world.name}`, r.x + 2, r.y - 14);
  }
  for (const scene of SCENES) {
    const r = mapCardRect(scene.index);
    const locked = scene.index + 1 > game.progress.unlocked;
    const stars = game.progress.stars[String(scene.index)] || 0;
    const world = WORLDS.find((w) => w.id === scene.world);
    roundRectPath(ctx, r.x, r.y, r.w, r.h, 12);
    const grad = ctx.createLinearGradient(r.x, r.y, r.x, r.y + r.h);
    grad.addColorStop(0, locked ? '#2a3350' : world.sky[1]);
    grad.addColorStop(1, locked ? '#1c243c' : world.ground2);
    ctx.fillStyle = grad; ctx.fill();
    ctx.strokeStyle = scene.index === game.sceneIndex ? '#ffd977' : 'rgba(255,255,255,0.35)';
    ctx.lineWidth = scene.index === game.sceneIndex ? 4 : 2; ctx.stroke();
    ctx.fillStyle = scene.world === 'winter' ? '#1d3557' : '#ffffff';
    ctx.font = 'bold 15px Georgia, serif';
    const title = `${scene.index + 1}. ${scene.name}`;
    const words = title.split(' ');
    let nameLine1 = '', nameLine2 = '';
    for (const w of words) {
      if ((nameLine1 + ' ' + w).trim().length <= 21) nameLine1 = (nameLine1 + ' ' + w).trim();
      else nameLine2 = (nameLine2 + ' ' + w).trim();
    }
    ctx.fillText(nameLine1, r.x + 12, r.y + 24);
    if (nameLine2) ctx.fillText(nameLine2, r.x + 12, r.y + 43);
    ctx.font = '14px Georgia, serif';
    ctx.fillStyle = scene.world === 'winter' ? '#7a4a00' : '#ffe9a3';
    ctx.fillText(locked ? '🔒 locked' :
      `🔎 ${scene.differences} differences · tier ${scene.tier}`, r.x + 12, r.y + 62);
    ctx.font = '19px Georgia, serif';
    ctx.fillStyle = scene.world === 'winter' ? '#b8860b' : '#ffd166';
    ctx.fillText('★'.repeat(stars) + '☆'.repeat(3 - stars), r.x + 12, r.y + 80);
  }
  MODES.forEach((mode, i) => {
    const r = modeCardRect(i);
    roundRectPath(ctx, r.x, r.y, r.w, r.h, 14);
    ctx.fillStyle = mode.id === game.modeId ? '#7a4a00' : '#22335c';
    ctx.fill();
    ctx.strokeStyle = mode.id === game.modeId ? '#ffd977' : 'rgba(255,255,255,0.3)';
    ctx.lineWidth = mode.id === game.modeId ? 4 : 2; ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.fillText(`${mode.icon} ${mode.name}`, r.x + 18, r.y + 38);
    ctx.fillStyle = '#cfe0f5';
    ctx.font = '16px Georgia, serif';
    const words = mode.blurb.split(' ');
    let line1 = '', line2 = '';
    for (const w of words) {
      if ((line1 + ' ' + w).length < 34) line1 = (line1 + ' ' + w).trim();
      else line2 = (line2 + ' ' + w).trim();
    }
    ctx.fillText(line1, r.x + 18, r.y + 66);
    ctx.fillText(line2, r.x + 18, r.y + 88);
  });
}
