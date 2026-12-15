// Scoring, streak combos and the 1-3 star rating awarded when a scene is cleared.
export function pointsForFind(combo, secondsLeftInRush) {
  const comboBonus = Math.min(combo, 10) * 25;
  const rushBonus = secondsLeftInRush > 0 ? Math.round(secondsLeftInRush) : 0;
  return 150 + comboBonus + rushBonus;
}

export function starRating({ elapsed, mistakes, hintsUsed, differenceCount }) {
  const par = differenceCount * 16;
  let stars = 1;
  if (elapsed <= par * 1.7 && mistakes <= 4) stars = 2;
  if (elapsed <= par && mistakes <= 1 && hintsUsed === 0) stars = 3;
  return stars;
}

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, '0')}`;
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem('twin-lantern-atlas-progress');
    if (raw) return JSON.parse(raw);
  } catch (err) { /* storage unavailable: play without saving */ }
  return { unlocked: 1, stars: {}, bestScore: 0 };
}

export function saveProgress(progress) {
  try {
    localStorage.setItem('twin-lantern-atlas-progress', JSON.stringify(progress));
  } catch (err) { /* storage unavailable: ignore */ }
}
