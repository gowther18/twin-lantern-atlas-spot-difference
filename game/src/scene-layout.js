// Scene layout builder: each of the 24 scenes places ~21 foreground objects in three
// depth rows plus sky pieces, all from the scene seed, with per-world object pools.
import { makeSeededRng } from './rng-seeded.js';

export const PANEL_W = 596;
export const PANEL_H = 500;
export const HORIZON_Y = 288;

const WORLD_POOLS = {
  harbor: ['boat', 'lantern', 'crates', 'barrel', 'cottage', 'sign', 'fence', 'boat', 'lantern', 'tower'],
  forest: ['pine', 'tree', 'mushroom', 'lantern', 'cottage', 'sign', 'pumpkin', 'fence', 'pine', 'tree'],
  market: ['stall', 'lantern', 'crates', 'barrel', 'gift', 'sign', 'stall', 'cottage', 'flowers', 'lantern'],
  observatory: ['dome', 'telescope', 'lantern', 'pine', 'cottage', 'sign', 'fence', 'telescope', 'tree', 'tower'],
  garden: ['flowers', 'tree', 'fountain', 'lantern', 'fence', 'sign', 'flowers', 'cottage', 'pumpkin', 'tree'],
  winter: ['snowman', 'pine', 'cottage', 'lantern', 'gift', 'fence', 'tower', 'sign', 'pine', 'crates'],
};

const COLOR_PAIRS = [
  ['#e84a5f', '#f6d8a8'], ['#2a9d8f', '#e9f5db'], ['#f28c28', '#7a3d63'],
  ['#4361ee', '#bfe3f2'], ['#9b5de5', '#ffd166'], ['#ef476f', '#118ab2'],
  ['#06d6a0', '#073b4c'], ['#e76f51', '#f4a261'], ['#5a8f3e', '#2e5f2a'],
  ['#c94f7c', '#f9c5d5'], ['#3d7ea6', '#f2d492'], ['#8a5a44', '#d9a441'],
];
const ALT_COLORS = ['#ffd166', '#06d6a0', '#ef476f', '#4361ee', '#f28c28', '#9b5de5', '#e84a5f', '#2a9d8f'];

export function buildSceneLayout(scene) {
  const rng = makeSeededRng(scene.seed * 7919 + 17);
  const pool = WORLD_POOLS[scene.world];
  const objects = [];
  const rows = [
    { y: 330, s: 64, count: 7 },
    { y: 404, s: 86, count: 6 },
    { y: 482, s: 106, count: 5 },
  ];
  let id = 0;
  for (const row of rows) {
    for (let i = 0; i < row.count; i++) {
      const slotX = (i + 0.5) * PANEL_W / row.count;
      const type = pool[rng.int(0, pool.length - 1)];
      const [color, color2] = COLOR_PAIRS[rng.int(0, COLOR_PAIRS.length - 1)];
      objects.push({
        id: id++, type,
        x: slotX + rng.range(-16, 16),
        y: row.y + rng.range(-6, 6),
        s: row.s * rng.range(0.88, 1.12),
        color, color2,
        altColor: ALT_COLORS[rng.int(0, ALT_COLORS.length - 1)],
        flip: rng.chance(0.5),
        variant: rng.chance(0.45),
      });
    }
  }
  // Sky pieces: two kites drifting high, fair game for differences too.
  for (let i = 0; i < 2; i++) {
    const [color, color2] = COLOR_PAIRS[rng.int(0, COLOR_PAIRS.length - 1)];
    objects.push({
      id: id++, type: 'kite',
      x: 110 + i * 340 + rng.range(-40, 40), y: 128 + rng.range(-24, 24),
      s: rng.range(62, 78), color, color2,
      altColor: ALT_COLORS[rng.int(0, ALT_COLORS.length - 1)],
      flip: rng.chance(0.5), variant: rng.chance(0.5),
    });
  }
  // Spare slots: objects that exist only in the right panel when an "extra" difference uses them.
  const spares = [];
  for (let i = 0; i < 3; i++) {
    const [color, color2] = COLOR_PAIRS[rng.int(0, COLOR_PAIRS.length - 1)];
    spares.push({
      id: 100 + i, type: pool[rng.int(0, pool.length - 1)],
      x: 90 + i * 200 + rng.range(-24, 24), y: 448 + rng.range(-14, 14),
      s: rng.range(66, 84), color, color2,
      altColor: ALT_COLORS[rng.int(0, ALT_COLORS.length - 1)],
      flip: rng.chance(0.5), variant: rng.chance(0.5), spare: true,
    });
  }
  return { objects, spares, decorSeed: scene.seed * 31 + 7 };
}
