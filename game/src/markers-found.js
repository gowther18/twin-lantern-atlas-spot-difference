// Found-difference markers: satisfying gold rings with a tick on BOTH panels,
// a red cross flash on a wrong guess, and the pulsing hint beacon.
export function drawFoundMarker(ctx, x, y, radius, pop) {
  const r = radius * (1 + pop * 0.35);
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2; ctx.stroke();
  const bx = x + r * 0.72, by = y - r * 0.72;
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.fillStyle = '#2a9d5f'; ctx.fill();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 6, by); ctx.lineTo(bx - 2, by + 5); ctx.lineTo(bx + 7, by - 5);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.stroke();
}

export function drawWrongCross(ctx, x, y, age) {
  const s = 17 * (1 - age * 0.25);
  ctx.globalAlpha = Math.max(0, 1 - age);
  ctx.strokeStyle = '#ff4d5e'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s);
  ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

export function drawHintBeacon(ctx, x, y, t) {
  for (let i = 0; i < 3; i++) {
    const phase = (t * 0.9 + i / 3) % 1;
    ctx.beginPath(); ctx.arc(x, y, 16 + phase * 52, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,209,102,${0.95 - phase * 0.85})`;
    ctx.lineWidth = 5 - phase * 3; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2);
  ctx.fillStyle = '#ffd166'; ctx.fill();
  ctx.strokeStyle = '#7a4a00'; ctx.lineWidth = 2.4; ctx.stroke();
}

export function drawSparkleBurst(ctx, x, y, age) {
  if (age > 1) return;
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    const d = 14 + age * 58;
    const sx = x + Math.cos(a) * d, sy = y + Math.sin(a) * d - age * 16;
    ctx.globalAlpha = 1 - age;
    ctx.fillStyle = i % 2 ? '#ffd166' : '#ffffff';
    ctx.beginPath();
    ctx.moveTo(sx, sy - 7); ctx.lineTo(sx + 2.6, sy - 2.6); ctx.lineTo(sx + 7, sy);
    ctx.lineTo(sx + 2.6, sy + 2.6); ctx.lineTo(sx, sy + 7); ctx.lineTo(sx - 2.6, sy + 2.6);
    ctx.lineTo(sx - 7, sy); ctx.lineTo(sx - 2.6, sy - 2.6);
    ctx.closePath(); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
