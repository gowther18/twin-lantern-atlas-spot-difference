// Fixed 1280x720 stage layout: title bar, two framed panels, control bar and buttons.
export const STAGE_W = 1280;
export const STAGE_H = 720;
export const PANEL_LEFT = { x: 24, y: 104, w: 596, h: 500 };
export const PANEL_RIGHT = { x: 660, y: 104, w: 596, h: 500 };
export const PANELS = [PANEL_LEFT, PANEL_RIGHT];

export const BUTTONS = [
  { id: 'hint', label: '💡 Hint (H)', x: 24, y: 624, w: 148, h: 52 },
  { id: 'lens', label: '🔍 Lens (M)', x: 184, y: 624, w: 148, h: 52 },
  { id: 'map', label: '🗺 Atlas Map', x: 344, y: 624, w: 160, h: 52 },
  { id: 'pause', label: '⏸ Pause', x: 516, y: 624, w: 128, h: 52 },
  { id: 'sound', label: '🔊 Sound', x: 656, y: 624, w: 128, h: 52 },
  { id: 'prev', label: '◀ Scene', x: 796, y: 624, w: 128, h: 52 },
  { id: 'next', label: 'Scene ▶', x: 936, y: 624, w: 128, h: 52 },
  { id: 'mode', label: 'Mode: Classic', x: 1076, y: 624, w: 180, h: 52 },
];

export function panelAtPoint(x, y) {
  for (let i = 0; i < PANELS.length; i++) {
    const p = PANELS[i];
    if (x >= p.x && x < p.x + p.w && y >= p.y && y < p.y + p.h) {
      return { panel: i, sx: x - p.x, sy: y - p.y };
    }
  }
  return null;
}

export function buttonAtPoint(x, y) {
  return BUTTONS.find((b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) || null;
}

export function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
