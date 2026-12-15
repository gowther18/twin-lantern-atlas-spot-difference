// Mouse input: click either picture to mark a difference, hover tracking for the
// magnifier lens, and clickable control-bar buttons, map cards and mode cards.
import { panelAtPoint, buttonAtPoint, STAGE_W, STAGE_H } from './layout-ui.js';
import { mapSceneAtPoint, modeAtPoint } from './level-map.js';

export function attachMouseInput(canvas, game, actions) {
  const toStage = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * STAGE_W / rect.width,
      y: (event.clientY - rect.top) * STAGE_H / rect.height,
    };
  };
  canvas.addEventListener('mousemove', (event) => {
    const p = toStage(event);
    const hit = panelAtPoint(p.x, p.y);
    game.mouse.x = p.x; game.mouse.y = p.y;
    game.mouse.panel = hit ? hit.panel : -1;
    if (hit) { game.mouse.sx = hit.sx; game.mouse.sy = hit.sy; }
  });
  canvas.addEventListener('click', (event) => {
    canvas.focus();
    const p = toStage(event);
    if (game.screen === 'map') {
      const modeId = modeAtPoint(p.x, p.y);
      if (modeId) { actions.setMode(modeId); return; }
      const sceneIndex = mapSceneAtPoint(p.x, p.y);
      if (sceneIndex >= 0) actions.selectScene(sceneIndex);
      return;
    }
    if (game.paused || game.finished || game.failed) { actions.overlayClick(p.x, p.y); return; }
    const button = buttonAtPoint(p.x, p.y);
    if (button) { actions.button(button.id); return; }
    const hit = panelAtPoint(p.x, p.y);
    if (hit) actions.mark(hit.panel, hit.sx, hit.sy);
  });
}
