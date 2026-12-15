// Keyboard input: arrow/WASD reticle over either panel, Enter/Space to mark,
// H hint, M magnifier, Tab switches panel, 1-6 jump worlds, Esc/P pause, arrows on map.
export function attachKeyboardInput(canvas, game, actions) {
  canvas.addEventListener('keydown', (event) => {
    const key = event.key;
    const lower = key.toLowerCase();
    const step = event.shiftKey ? 42 : 17;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Tab'].includes(key)) event.preventDefault();
    if (game.screen === 'map') {
      if (key === 'Escape') actions.closeMap();
      if (key === 'ArrowRight') actions.mapMove(4);
      if (key === 'ArrowLeft') actions.mapMove(-4);
      if (key === 'ArrowDown') actions.mapMove(1);
      if (key === 'ArrowUp') actions.mapMove(-1);
      if (key === 'Enter' || key === ' ') actions.selectScene(game.sceneIndex);
      if (['1', '2', '3', '4'].includes(key)) actions.setModeByIndex(Number(key) - 1);
      return;
    }
    game.cursor.visible = true;
    if (key === 'ArrowLeft' || lower === 'a') game.cursor.x = Math.max(12, game.cursor.x - step);
    else if (key === 'ArrowRight' || lower === 'd') game.cursor.x = Math.min(584, game.cursor.x + step);
    else if (key === 'ArrowUp' || lower === 'w') game.cursor.y = Math.max(12, game.cursor.y - step);
    else if (key === 'ArrowDown' || lower === 's') game.cursor.y = Math.min(488, game.cursor.y + step);
    else if (key === 'Tab') game.cursor.panel = 1 - game.cursor.panel;
    else if (key === 'Enter' || key === ' ') actions.mark(game.cursor.panel, game.cursor.x, game.cursor.y);
    else if (lower === 'h') actions.button('hint');
    else if (lower === 'm') actions.button('lens');
    else if (lower === 'p' || key === 'Escape') actions.button('pause');
    else if (lower === 'g') actions.button('map');
    else if (key === '[') actions.button('prev');
    else if (key === ']') actions.button('next');
    else if (['1', '2', '3', '4', '5', '6'].includes(key)) actions.jumpWorld(Number(key) - 1);
  });
}

export function drawKeyboardReticle(ctx, game, panelOrigin) {
  if (!game.cursor.visible || game.screen !== 'play') return;
  const x = panelOrigin.x + game.cursor.x;
  const y = panelOrigin.y + game.cursor.y;
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, 21, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#e84a5f'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x - 30, y); ctx.lineTo(x - 12, y);
  ctx.moveTo(x + 12, y); ctx.lineTo(x + 30, y);
  ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 12);
  ctx.moveTo(x, y + 12); ctx.lineTo(x, y + 30);
  ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, 3.4, 0, Math.PI * 2);
  ctx.fillStyle = '#e84a5f'; ctx.fill();
}
