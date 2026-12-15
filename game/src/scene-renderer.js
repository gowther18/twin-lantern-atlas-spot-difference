// Twin-panel scene renderer: draws the left picture untouched and the right picture
// with every planned difference applied, so the pair is near-identical by construction.
import { WORLDS } from './scene-catalog.js';
import { makeSeededRng } from './rng-seeded.js';
import { OBJECT_PAINTERS } from './art-primitives.js';
import { applyDifferenceToObject } from './differences-plan.js';
import { drawHarborBackdrop } from './scenes-harbor.js';
import { drawForestBackdrop } from './scenes-forest.js';
import { drawMarketBackdrop } from './scenes-market.js';
import { drawObservatoryBackdrop } from './scenes-observatory.js';
import { drawGardenBackdrop } from './scenes-garden.js';
import { drawWinterBackdrop } from './scenes-winter.js';

const BACKDROPS = {
  harbor: drawHarborBackdrop, forest: drawForestBackdrop, market: drawMarketBackdrop,
  observatory: drawObservatoryBackdrop, garden: drawGardenBackdrop, winter: drawWinterBackdrop,
};

export function drawScenePanel(ctx, scene, layout, differences, side, t) {
  const world = WORLDS.find((w) => w.id === scene.world);
  BACKDROPS[scene.world](ctx, world, makeSeededRng(layout.decorSeed), t);
  const diffByObject = new Map(differences.map((d) => [d.objectId, d.kind]));
  const drawOrder = layout.objects.slice().sort((a, b) => a.y - b.y);
  for (const obj of drawOrder) {
    if (side === 'right' && diffByObject.has(obj.id)) {
      const altered = applyDifferenceToObject(obj, diffByObject.get(obj.id));
      if (altered) OBJECT_PAINTERS[altered.type](ctx, altered);
    } else {
      OBJECT_PAINTERS[obj.type](ctx, obj);
    }
  }
  if (side === 'right') {
    for (const spare of layout.spares) {
      if (diffByObject.get(spare.id) === 'extra') OBJECT_PAINTERS[spare.type](ctx, spare);
    }
  }
  // Soft vignette so both panels feel like framed atlas plates.
  const v = ctx.createRadialGradient(298, 240, 210, 298, 250, 460);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(10,14,34,0.20)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, 596, 500);
}
