// Scene catalog: 24 hand-named scenes across 6 themed worlds, 4 scenes per world.
// Difference counts rise 6, 7, 8, 9 inside each world: 180 differences in total.
export const WORLDS = [
  { id: 'harbor', name: 'Lantern Harbor', icon: '⚓', accent: '#ffb347',
    sky: ['#2b4a7a', '#7fb2d9', '#f6d8a8'], far: '#3d6391', ground: '#2e6f8e', ground2: '#1f5570' },
  { id: 'forest', name: 'Firefly Forest', icon: '🌲', accent: '#8fe388',
    sky: ['#173a2e', '#2e6b4f', '#bfe3a8'], far: '#20503c', ground: '#2c5f3a', ground2: '#1e4629' },
  { id: 'market', name: 'Spice Market', icon: '🏮', accent: '#ff8a5c',
    sky: ['#5a2d5e', '#c65d7b', '#ffd9a0'], far: '#7a3d63', ground: '#8a5a44', ground2: '#6e4433' },
  { id: 'observatory', name: 'Star Observatory', icon: '🔭', accent: '#b9a7ff',
    sky: ['#0d1233', '#26306e', '#5d5fa8'], far: '#1c2450', ground: '#2c3468', ground2: '#1d2349' },
  { id: 'garden', name: 'Clockwork Garden', icon: '🌷', accent: '#ff9ecb',
    sky: ['#3a7ca5', '#8fd0e8', '#fdf3c4'], far: '#5d9c7a', ground: '#4e9a52', ground2: '#38763d' },
  { id: 'winter', name: 'Winter Village', icon: '❄', accent: '#a8e6ff',
    sky: ['#33507e', '#7fa8cf', '#e8f3fb'], far: '#5d82ab', ground: '#eef6fc', ground2: '#cfe4f2' },
];

const SCENE_NAMES = {
  harbor: ['Dawn at the Lantern Pier', 'Boats Resting at Low Tide', 'The Lighthouse Steps', 'Night Market on the Water'],
  forest: ['Mushroom Hollow', 'The Old Pine Clearing', 'Fireflies over the Brook', 'The Owl Tree at Dusk'],
  market: ['Morning Spice Stalls', 'Lantern Alley', 'The Carpet Seller Row', 'Festival Eve Bazaar'],
  observatory: ['First Stars over the Dome', 'The Telescope Terrace', 'Comet Watch Night', 'The Moon Library Roof'],
  garden: ['Tulip Clock Beds', 'The Gearwheel Fountain', 'Butterfly Conservatory', 'Sunset Rose Maze'],
  winter: ['First Snow on Pine Lane', 'The Frozen Village Pond', 'Reindeer Stable Yard', 'Aurora over the Chapel'],
};

export const SCENES = WORLDS.flatMap((world, wi) =>
  SCENE_NAMES[world.id].map((name, si) => ({
    index: wi * 4 + si,
    world: world.id,
    worldName: world.name,
    name,
    seed: 1000 + wi * 977 + si * 131,
    differences: 6 + si,
    tier: si + 1,
  })),
);

export const TOTAL_SCENES = SCENES.length; // 24
export const TOTAL_DIFFERENCES = SCENES.reduce((sum, s) => sum + s.differences, 0); // 180
export const TOTAL_WORLDS = WORLDS.length; // 6
