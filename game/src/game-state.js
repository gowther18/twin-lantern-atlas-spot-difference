// Core game state and rules: starting scenes, marking guesses on either panel,
// hints, mistake penalties, combo streaks, timers and scene completion.
import { SCENES } from './scene-catalog.js';
import { buildSceneLayout } from './scene-layout.js';
import { planDifferences } from './differences-plan.js';
import { modeById } from './modes.js';
import { pointsForFind, starRating, loadProgress, saveProgress } from './scoring-stars.js';
import { hashStringToSeed } from './rng-seeded.js';

export function createGame() {
  return {
    screen: 'play', // play | map
    modeId: 'classic',
    sceneIndex: 0,
    scene: SCENES[0],
    layout: null,
    differences: [],
    found: new Set(),
    foundAt: new Map(),
    mistakes: 0,
    hintsLeft: 3,
    hintsUsed: 0,
    hintTarget: -1,
    hintUntil: 0,
    score: 0,
    combo: 0,
    bestCombo: 0,
    elapsed: 0,
    timeLeft: 0,
    paused: false,
    finished: false,
    failed: false,
    stars: 0,
    lensOn: false,
    mouse: { x: 640, y: 360, panel: -1, sx: 298, sy: 250 },
    cursor: { panel: 0, x: 298, y: 250, visible: false },
    wrongMarks: [],
    bursts: [],
    message: '',
    messageUntil: 0,
    progress: loadProgress(),
    dailyLabel: '',
    t: 0,
    shotFrozen: false,
  };
}

export function startScene(game, sceneIndex, modeId, dailySeed) {
  const mode = modeById(modeId || game.modeId);
  game.modeId = mode.id;
  let scene = SCENES[Math.max(0, Math.min(SCENES.length - 1, sceneIndex))];
  if (mode.id === 'daily') {
    const seed = dailySeed ?? hashStringToSeed(new Date().toISOString().slice(0, 10));
    scene = { ...SCENES[seed % SCENES.length], seed: seed % 100000, name: `${SCENES[seed % SCENES.length].name} (Daily)` };
    game.dailyLabel = new Date().toISOString().slice(0, 10);
  }
  game.scene = scene;
  game.sceneIndex = scene.index;
  game.layout = buildSceneLayout(scene);
  game.differences = planDifferences(scene, game.layout);
  game.found = new Set();
  game.foundAt = new Map();
  game.mistakes = 0;
  game.hintsLeft = mode.hints;
  game.hintsUsed = 0;
  game.hintTarget = -1;
  game.score = 0;
  game.combo = 0;
  game.bestCombo = 0;
  game.elapsed = 0;
  game.timeLeft = mode.timer === 'down' ? mode.startSeconds : 0;
  game.paused = false;
  game.finished = false;
  game.failed = false;
  game.stars = 0;
  game.wrongMarks = [];
  game.bursts = [];
  game.screen = 'play';
  game.message = `Find ${scene.differences} differences!`;
  game.messageUntil = game.t + 2.6;
  return game;
}

export function remainingCount(game) {
  return game.differences.length - game.found.size;
}

export function markGuess(game, panel, sx, sy) {
  // Returns 'found' | 'wrong' | 'ignored'. Either panel can be clicked.
  if (game.paused || game.finished || game.failed || game.screen !== 'play') return 'ignored';
  const hitIndex = game.differences.findIndex((d, i) =>
    !game.found.has(i) && Math.hypot(d.x - sx, d.y - sy) <= d.radius + 8);
  if (hitIndex >= 0) {
    game.found.add(hitIndex);
    game.foundAt.set(hitIndex, game.t);
    game.combo += 1;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    const mode = modeById(game.modeId);
    game.score += pointsForFind(game.combo, mode.timer === 'down' ? game.timeLeft : 0);
    if (mode.timer === 'down') game.timeLeft += mode.bonusSeconds;
    if (game.hintTarget === hitIndex) game.hintTarget = -1;
    const d = game.differences[hitIndex];
    game.bursts.push({ x: d.x, y: d.y, panel, at: game.t });
    game.message = remainingCount(game) === 0 ? 'All differences found!' :
      `${remainingCount(game)} to go${game.combo >= 3 ? ` — combo x${game.combo}!` : ''}`;
    game.messageUntil = game.t + 1.8;
    if (remainingCount(game) === 0) finishScene(game);
    return 'found';
  }
  const already = game.differences.some((d, i) =>
    game.found.has(i) && Math.hypot(d.x - sx, d.y - sy) <= d.radius + 8);
  if (already) return 'ignored';
  game.mistakes += 1;
  game.combo = 0;
  const mode = modeById(game.modeId);
  if (mode.timer === 'down') game.timeLeft = Math.max(0, game.timeLeft - mode.mistakeSeconds);
  if (mode.timer === 'up') game.elapsed += mode.mistakeSeconds;
  game.score = Math.max(0, game.score - 40);
  game.wrongMarks.push({ panel, x: sx, y: sy, at: game.t });
  game.message = mode.id === 'zen' ? 'Not there — keep looking.' :
    `No difference there (${mode.timer === 'down' ? '-' : '+'}${mode.mistakeSeconds}s)`;
  game.messageUntil = game.t + 1.6;
  return 'wrong';
}

export function useHint(game) {
  if (game.paused || game.finished || game.failed) return -1;
  if (game.hintsLeft <= 0) {
    game.message = 'No hints left!';
    game.messageUntil = game.t + 1.6;
    return -1;
  }
  const unfound = game.differences.map((d, i) => i).filter((i) => !game.found.has(i));
  if (!unfound.length) return -1;
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.combo = 0;
  game.hintTarget = unfound[Math.floor(Math.random() * unfound.length)];
  game.hintUntil = game.t + 3.2;
  game.message = 'The lantern light shows one difference…';
  game.messageUntil = game.t + 2;
  return game.hintTarget;
}

function finishScene(game) {
  game.finished = true;
  const mode = modeById(game.modeId);
  const timeForStars = mode.timer === 'down' ? mode.startSeconds + game.found.size * mode.bonusSeconds - game.timeLeft : game.elapsed;
  game.stars = starRating({
    elapsed: Math.max(1, timeForStars), mistakes: game.mistakes,
    hintsUsed: game.hintsUsed, differenceCount: game.differences.length,
  });
  game.score += game.stars * 250;
  const key = String(game.scene.index);
  game.progress.stars[key] = Math.max(game.progress.stars[key] || 0, game.stars);
  game.progress.unlocked = Math.max(game.progress.unlocked, Math.min(SCENES.length, game.scene.index + 2));
  game.progress.bestScore = Math.max(game.progress.bestScore, game.score);
  saveProgress(game.progress);
}

export function tickGame(game, dt) {
  game.t += dt;
  if (game.screen !== 'play' || game.paused || game.finished || game.failed) return;
  const mode = modeById(game.modeId);
  if (mode.timer === 'up') game.elapsed += dt;
  if (mode.timer === 'down') {
    game.timeLeft -= dt;
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      game.failed = true;
      game.message = 'Time up!';
    }
  }
  game.wrongMarks = game.wrongMarks.filter((m) => game.t - m.at < 0.9);
  game.bursts = game.bursts.filter((b) => game.t - b.at < 0.85);
  if (game.hintTarget >= 0 && game.t > game.hintUntil) game.hintTarget = -1;
}
