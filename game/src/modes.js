// Four play modes: Classic hunt, Timed Rush countdown, calm Zen, and a Daily seeded scene.
export const MODES = [
  { id: 'classic', name: 'Classic', icon: '🧭', hints: 3, timer: 'up', mistakeSeconds: 5,
    blurb: 'Find every difference. Clock counts up, mistakes add 5s.' },
  { id: 'rush', name: 'Timed Rush', icon: '⏱', hints: 2, timer: 'down', startSeconds: 90,
    bonusSeconds: 8, mistakeSeconds: 6, blurb: '90 seconds! Each find adds +8s, mistakes cost 6s.' },
  { id: 'zen', name: 'Zen', icon: '🍃', hints: 99, timer: 'none', mistakeSeconds: 0,
    blurb: 'No clock, no penalties, unlimited gentle hints.' },
  { id: 'daily', name: 'Daily Atlas', icon: '📅', hints: 3, timer: 'up', mistakeSeconds: 5,
    blurb: 'One seeded scene per day, the same for every hunter.' },
];

export function modeById(id) {
  return MODES.find((m) => m.id === id) || MODES[0];
}
