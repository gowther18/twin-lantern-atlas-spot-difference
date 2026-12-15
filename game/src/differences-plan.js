// Difference planner: picks well-separated objects and assigns each a fair change kind
// (recolour, vanished, extra object, flipped, resized, pattern on/off) for the right panel.
import { makeSeededRng } from './rng-seeded.js';

export const DIFFERENCE_KINDS = ['color', 'missing', 'variant', 'flip', 'size', 'extra'];

export function planDifferences(scene, layout) {
  const rng = makeSeededRng(scene.seed * 104729 + 3);
  const candidates = rng.shuffle(layout.objects.slice());
  const chosen = [];
  for (const obj of candidates) {
    if (chosen.length >= scene.differences) break;
    const cx = obj.x, cy = obj.y - obj.s * 0.45;
    const tooClose = chosen.some((d) => Math.hypot(d.x - cx, d.y - cy) < 104);
    if (!tooClose) chosen.push({ objectId: obj.id, x: cx, y: cy, radius: 40 });
  }
  // Relax spacing if a crowded scene could not fit every difference.
  if (chosen.length < scene.differences) {
    for (const obj of candidates) {
      if (chosen.length >= scene.differences) break;
      if (chosen.some((d) => d.objectId === obj.id)) continue;
      chosen.push({ objectId: obj.id, x: obj.x, y: obj.y - obj.s * 0.45, radius: 40 });
    }
  }
  const kinds = rng.shuffle(DIFFERENCE_KINDS.concat(DIFFERENCE_KINDS, DIFFERENCE_KINDS));
  let spareIndex = 0;
  return chosen.map((d, i) => {
    let kind = kinds[i % kinds.length];
    if (kind === 'extra') {
      if (spareIndex >= layout.spares.length) kind = 'color';
      else {
        const spare = layout.spares[spareIndex++];
        return { ...d, kind, objectId: spare.id, x: spare.x, y: spare.y - spare.s * 0.45 };
      }
    }
    return { ...d, kind };
  });
}

export function applyDifferenceToObject(obj, kind) {
  // Returns the right-panel version of an object, or null when it vanished.
  if (kind === 'missing') return null;
  const copy = { ...obj };
  if (kind === 'color') { copy.color = obj.altColor; }
  if (kind === 'variant') { copy.variant = !obj.variant; copy.color2 = obj.altColor; }
  if (kind === 'flip') { copy.flip = !obj.flip; }
  if (kind === 'size') { copy.s = obj.s * 1.5; }
  return copy;
}
