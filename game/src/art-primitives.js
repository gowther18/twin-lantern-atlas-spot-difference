// Original procedural art primitives: every lantern, boat, tree, stall and snowman
// in both panels is drawn from these small canvas painters, no image files at all.
function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function rect(ctx, x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
function line(ctx, x1, y1, x2, y2, stroke, w) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = w || 2; ctx.stroke();
}
function shadow(ctx, o) {
  ctx.beginPath(); ctx.ellipse(o.x, o.y + 3, o.s * 0.42, o.s * 0.09, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fill();
}

export function drawLanternPost(ctx, o) {
  shadow(ctx, o);
  line(ctx, o.x, o.y, o.x, o.y - o.s, '#3a2c20', Math.max(3, o.s * 0.07));
  line(ctx, o.x, o.y - o.s, o.x + (o.flip ? -1 : 1) * o.s * 0.34, o.y - o.s, '#3a2c20', 3);
  const lx = o.x + (o.flip ? -1 : 1) * o.s * 0.34, ly = o.y - o.s + o.s * 0.2;
  const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, o.s * 0.42);
  glow.addColorStop(0, 'rgba(255,214,120,0.85)'); glow.addColorStop(1, 'rgba(255,214,120,0)');
  circle(ctx, lx, ly, o.s * 0.42, glow);
  rect(ctx, lx - o.s * 0.11, ly - o.s * 0.16, o.s * 0.22, o.s * 0.32, o.color);
  rect(ctx, lx - o.s * 0.14, ly - o.s * 0.2, o.s * 0.28, o.s * 0.06, '#3a2c20');
  rect(ctx, lx - o.s * 0.14, ly + o.s * 0.14, o.s * 0.28, o.s * 0.06, '#3a2c20');
  circle(ctx, lx, ly, o.s * 0.055, '#fff6d8');
  if (o.variant) { line(ctx, lx - o.s * 0.11, ly, lx + o.s * 0.11, ly, '#3a2c20', 2); }
}

export function drawPineTree(ctx, o) {
  shadow(ctx, o);
  rect(ctx, o.x - o.s * 0.05, o.y - o.s * 0.18, o.s * 0.1, o.s * 0.18, '#5a3d26');
  for (let i = 0; i < 3; i++) {
    const w = o.s * (0.62 - i * 0.15), top = o.y - o.s * (0.42 + i * 0.26);
    tri(ctx, o.x - w / 2, top + o.s * 0.34, o.x + w / 2, top + o.s * 0.34, o.x, top, i % 2 ? o.color2 : o.color);
  }
  if (o.variant) {
    circle(ctx, o.x - o.s * 0.14, o.y - o.s * 0.42, o.s * 0.05, '#e84a5f');
    circle(ctx, o.x + o.s * 0.16, o.y - o.s * 0.6, o.s * 0.05, '#ffd166');
    circle(ctx, o.x, o.y - o.s * 0.78, o.s * 0.05, '#e84a5f');
  }
}

export function drawRoundTree(ctx, o) {
  shadow(ctx, o);
  line(ctx, o.x, o.y, o.x + (o.flip ? -1 : 1) * o.s * 0.08, o.y - o.s * 0.45, '#5a3d26', o.s * 0.09);
  circle(ctx, o.x, o.y - o.s * 0.68, o.s * 0.34, o.color);
  circle(ctx, o.x - o.s * 0.26, o.y - o.s * 0.52, o.s * 0.24, o.color2);
  circle(ctx, o.x + o.s * 0.26, o.y - o.s * 0.52, o.s * 0.24, o.color);
  if (o.variant) {
    for (const [dx, dy] of [[-0.15, -0.7], [0.1, -0.82], [0.2, -0.55], [-0.02, -0.58]])
      circle(ctx, o.x + dx * o.s, o.y + dy * o.s, o.s * 0.045, '#ff5d73');
  }
}

export function drawCottage(ctx, o) {
  shadow(ctx, o);
  const w = o.s * 0.95, h = o.s * 0.58;
  rect(ctx, o.x - w / 2, o.y - h, w, h, o.color);
  tri(ctx, o.x - w * 0.62, o.y - h, o.x + w * 0.62, o.y - h, o.x, o.y - h - o.s * 0.42, o.color2);
  rect(ctx, o.x + (o.flip ? -1 : 1) * w * 0.24, o.y - h - o.s * 0.34, o.s * 0.13, o.s * 0.3, '#8a7a6a');
  rect(ctx, o.x - o.s * 0.11, o.y - o.s * 0.34, o.s * 0.22, o.s * 0.34, '#5a3d26');
  circle(ctx, o.x + o.s * 0.06, o.y - o.s * 0.17, 2.5, '#ffd166');
  for (const dx of [-0.32, 0.32]) {
    rect(ctx, o.x + dx * w - o.s * 0.1, o.y - h + o.s * 0.12, o.s * 0.2, o.s * 0.2, o.variant ? '#ffe9a3' : '#bfe3f2');
    line(ctx, o.x + dx * w, o.y - h + o.s * 0.12, o.x + dx * w, o.y - h + o.s * 0.32, '#5a3d26', 2);
  }
}

export function drawBoat(ctx, o) {
  const dir = o.flip ? -1 : 1;
  ctx.beginPath();
  ctx.moveTo(o.x - o.s * 0.55, o.y - o.s * 0.22);
  ctx.lineTo(o.x + o.s * 0.55, o.y - o.s * 0.22);
  ctx.lineTo(o.x + o.s * 0.36, o.y);
  ctx.lineTo(o.x - o.s * 0.36, o.y);
  ctx.closePath(); ctx.fillStyle = o.color; ctx.fill();
  rect(ctx, o.x - o.s * 0.55, o.y - o.s * 0.3, o.s * 1.1, o.s * 0.09, o.color2);
  line(ctx, o.x, o.y - o.s * 0.28, o.x, o.y - o.s * 1.05, '#5a3d26', 3);
  tri(ctx, o.x, o.y - o.s * 1.02, o.x, o.y - o.s * 0.34, o.x + dir * o.s * 0.44, o.y - o.s * 0.34,
    o.variant ? '#ffd166' : '#fdf6e3');
  tri(ctx, o.x, o.y - o.s * 0.95, o.x, o.y - o.s * 0.36, o.x - dir * o.s * 0.3, o.y - o.s * 0.36, o.color2);
  circle(ctx, o.x - o.s * 0.24, o.y - o.s * 0.11, o.s * 0.055, '#fdf6e3');
  circle(ctx, o.x + o.s * 0.24, o.y - o.s * 0.11, o.s * 0.055, '#fdf6e3');
}

export function drawMarketStall(ctx, o) {
  shadow(ctx, o);
  const w = o.s * 1.05;
  rect(ctx, o.x - w / 2, o.y - o.s * 0.42, w, o.s * 0.42, '#7a4a30');
  for (let i = 0; i < 5; i++)
    circle(ctx, o.x - w / 2 + (i + 0.5) * w / 5, o.y - o.s * 0.47, o.s * 0.085,
      [o.color, o.color2, '#ffd166'][i % 3]);
  line(ctx, o.x - w / 2, o.y, o.x - w / 2, o.y - o.s * 0.92, '#5a3d26', 4);
  line(ctx, o.x + w / 2, o.y, o.x + w / 2, o.y - o.s * 0.92, '#5a3d26', 4);
  for (let i = 0; i < 6; i++) {
    const x0 = o.x - w * 0.62 + i * w * 1.24 / 6;
    ctx.beginPath();
    ctx.moveTo(x0, o.y - o.s * 0.86); ctx.lineTo(x0 + w * 1.24 / 6, o.y - o.s * 0.86);
    ctx.lineTo(o.x + (o.flip ? -1 : 1) * o.s * 0.06, o.y - o.s * 1.22);
    ctx.closePath(); ctx.fillStyle = i % 2 ? o.color : '#fdf6e3'; ctx.fill();
  }
  if (o.variant) circle(ctx, o.x, o.y - o.s * 1.26, o.s * 0.06, '#ffd166');
}

export function drawTelescope(ctx, o) {
  shadow(ctx, o);
  const dir = o.flip ? -1 : 1;
  for (const dx of [-0.3, 0, 0.3])
    line(ctx, o.x, o.y - o.s * 0.52, o.x + dx * o.s, o.y, '#4a3b2c', 4);
  ctx.save();
  ctx.translate(o.x, o.y - o.s * 0.62);
  ctx.rotate(dir * -0.62);
  rect(ctx, -o.s * 0.42, -o.s * 0.11, o.s * 0.84, o.s * 0.22, o.color);
  rect(ctx, o.s * 0.3, -o.s * 0.14, o.s * 0.16, o.s * 0.28, o.color2);
  rect(ctx, -o.s * 0.52, -o.s * 0.06, o.s * 0.12, o.s * 0.12, '#d9a441');
  if (o.variant) { circle(ctx, 0, 0, o.s * 0.07, '#ffd166'); }
  ctx.restore();
}

export function drawDome(ctx, o) {
  shadow(ctx, o);
  const w = o.s * 1.0, h = o.s * 0.52;
  rect(ctx, o.x - w / 2, o.y - h, w, h, o.color);
  ctx.beginPath(); ctx.arc(o.x, o.y - h, w / 2, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = o.color2; ctx.fill();
  rect(ctx, o.x - o.s * 0.07, o.y - h - w / 2, o.s * 0.14, o.s * 0.2, '#2c3468');
  for (const dx of [-0.3, 0, 0.3])
    rect(ctx, o.x + dx * w - o.s * 0.07, o.y - h + o.s * 0.14, o.s * 0.14, o.s * 0.24,
      o.variant ? '#ffe9a3' : '#a8c8ec');
  rect(ctx, o.x - o.s * 0.1, o.y - o.s * 0.32, o.s * 0.2, o.s * 0.32, '#3a2c20');
}

export function drawFlowerBed(ctx, o) {
  ctx.beginPath(); ctx.ellipse(o.x, o.y - o.s * 0.06, o.s * 0.55, o.s * 0.16, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#5a4632'; ctx.fill();
  const rngPos = [[-0.4, -0.2], [-0.2, -0.34], [0, -0.22], [0.2, -0.36], [0.4, -0.2], [-0.1, -0.44], [0.12, -0.48]];
  for (const [dx, dy] of rngPos) {
    line(ctx, o.x + dx * o.s, o.y - o.s * 0.08, o.x + dx * o.s, o.y + dy * o.s, '#2e7d46', 3);
    for (let p = 0; p < 5; p++) {
      const a = p / 5 * Math.PI * 2;
      circle(ctx, o.x + dx * o.s + Math.cos(a) * o.s * 0.07,
        o.y + dy * o.s + Math.sin(a) * o.s * 0.07, o.s * 0.06, o.variant ? o.color2 : o.color);
    }
    circle(ctx, o.x + dx * o.s, o.y + dy * o.s, o.s * 0.045, '#ffd166');
  }
}

export function drawSnowman(ctx, o) {
  shadow(ctx, o);
  circle(ctx, o.x, o.y - o.s * 0.24, o.s * 0.27, '#ffffff');
  circle(ctx, o.x, o.y - o.s * 0.62, o.s * 0.2, '#ffffff');
  circle(ctx, o.x, o.y - o.s * 0.92, o.s * 0.15, '#ffffff');
  rect(ctx, o.x - o.s * 0.16, o.y - o.s * 1.08, o.s * 0.32, o.s * 0.05, o.color);
  rect(ctx, o.x - o.s * 0.11, o.y - o.s * 1.3, o.s * 0.22, o.s * 0.23, o.color);
  rect(ctx, o.x - o.s * 0.17, o.y - o.s * 0.78, o.s * 0.34, o.s * 0.09, o.color2);
  const dir = o.flip ? -1 : 1;
  tri(ctx, o.x, o.y - o.s * 0.92, o.x + dir * o.s * 0.24, o.y - o.s * 0.89, o.x, o.y - o.s * 0.86, '#f28c28');
  circle(ctx, o.x - o.s * 0.05, o.y - o.s * 0.97, 2.4, '#222');
  circle(ctx, o.x + o.s * 0.05, o.y - o.s * 0.97, 2.4, '#222');
  line(ctx, o.x - o.s * 0.18, o.y - o.s * 0.66, o.x - o.s * 0.44, o.y - o.s * 0.86, '#5a3d26', 3);
  line(ctx, o.x + o.s * 0.18, o.y - o.s * 0.66, o.x + o.s * 0.44, o.y - o.s * (o.variant ? 0.5 : 0.86), '#5a3d26', 3);
  circle(ctx, o.x, o.y - o.s * 0.6, 3, '#222'); circle(ctx, o.x, o.y - o.s * 0.46, 3, '#222');
}

export function drawMushroomCluster(ctx, o) {
  shadow(ctx, o);
  for (const [dx, sc] of [[-0.28, 0.7], [0, 1], [0.3, 0.55]]) {
    const x = o.x + dx * o.s, h = o.s * 0.5 * sc;
    rect(ctx, x - o.s * 0.07 * sc, o.y - h, o.s * 0.14 * sc, h, '#f3e5cf');
    ctx.beginPath(); ctx.arc(x, o.y - h, o.s * 0.24 * sc, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = o.color; ctx.fill();
    if (o.variant) {
      circle(ctx, x - o.s * 0.1 * sc, o.y - h - o.s * 0.08 * sc, o.s * 0.04, '#fff');
      circle(ctx, x + o.s * 0.09 * sc, o.y - h - o.s * 0.05 * sc, o.s * 0.032, '#fff');
    }
  }
}

export function drawCrateStack(ctx, o) {
  shadow(ctx, o);
  const w = o.s * 0.52;
  rect(ctx, o.x - w / 2, o.y - w, w, w, o.color);
  line(ctx, o.x - w / 2, o.y - w, o.x + w / 2, o.y, '#5a3d26', 3);
  line(ctx, o.x + w / 2, o.y - w, o.x - w / 2, o.y, '#5a3d26', 3);
  rect(ctx, o.x - w * 0.32, o.y - w * 1.62, w * 0.64, w * 0.64, o.color2);
  if (o.variant) circle(ctx, o.x, o.y - w * 1.3, w * 0.14, '#ffd166');
}

export function drawBarrel(ctx, o) {
  shadow(ctx, o);
  ctx.beginPath();
  ctx.ellipse(o.x, o.y - o.s * 0.3, o.s * 0.26, o.s * 0.32, 0, 0, Math.PI * 2);
  ctx.fillStyle = o.color; ctx.fill();
  ctx.beginPath(); ctx.ellipse(o.x, o.y - o.s * 0.6, o.s * 0.22, o.s * 0.07, 0, 0, Math.PI * 2);
  ctx.fillStyle = o.color2; ctx.fill();
  line(ctx, o.x - o.s * 0.25, o.y - o.s * 0.42, o.x + o.s * 0.25, o.y - o.s * 0.42, '#3a2c20', 3);
  line(ctx, o.x - o.s * 0.24, o.y - o.s * 0.18, o.x + o.s * 0.24, o.y - o.s * 0.18, '#3a2c20', 3);
  if (o.variant) circle(ctx, o.x, o.y - o.s * 0.3, o.s * 0.07, '#ffd166');
}

export function drawFenceRun(ctx, o) {
  shadow(ctx, o);
  for (let i = 0; i < 4; i++) {
    const x = o.x - o.s * 0.45 + i * o.s * 0.3;
    rect(ctx, x - 3, o.y - o.s * 0.52, 6, o.s * 0.52, o.color);
    tri(ctx, x - 5, o.y - o.s * 0.52, x + 5, o.y - o.s * 0.52, x, o.y - o.s * 0.64, o.color);
  }
  rect(ctx, o.x - o.s * 0.55, o.y - o.s * 0.44, o.s * 1.1, 5, o.color2);
  rect(ctx, o.x - o.s * 0.55, o.y - o.s * 0.2, o.s * 1.1, 5, o.color2);
  if (o.variant) circle(ctx, o.x, o.y - o.s * 0.72, o.s * 0.09, '#e84a5f');
}

export function drawKite(ctx, o) {
  const sway = o.flip ? -1 : 1;
  tri(ctx, o.x, o.y - o.s, o.x + o.s * 0.34, o.y - o.s * 0.55, o.x, o.y - o.s * 0.1, o.color);
  tri(ctx, o.x, o.y - o.s, o.x - o.s * 0.34, o.y - o.s * 0.55, o.x, o.y - o.s * 0.1, o.color2);
  line(ctx, o.x - o.s * 0.34, o.y - o.s * 0.55, o.x + o.s * 0.34, o.y - o.s * 0.55, 'rgba(0,0,0,0.25)', 2);
  ctx.beginPath(); ctx.moveTo(o.x, o.y - o.s * 0.1);
  ctx.quadraticCurveTo(o.x + sway * o.s * 0.3, o.y + o.s * 0.25, o.x + sway * o.s * 0.1, o.y + o.s * 0.55);
  ctx.strokeStyle = 'rgba(40,40,60,0.7)'; ctx.lineWidth = 2; ctx.stroke();
  if (o.variant) circle(ctx, o.x, o.y - o.s * 0.55, o.s * 0.08, '#ffd166');
}

export function drawGiftBox(ctx, o) {
  shadow(ctx, o);
  const w = o.s * 0.62;
  rect(ctx, o.x - w / 2, o.y - w * 0.8, w, w * 0.8, o.color);
  rect(ctx, o.x - w * 0.56, o.y - w * 0.95, w * 1.12, w * 0.18, o.color2);
  rect(ctx, o.x - w * 0.08, o.y - w * 0.95, w * 0.16, w * 0.95, '#ffd166');
  circle(ctx, o.x - w * 0.14, o.y - w * 1.04, w * 0.13, o.color2);
  circle(ctx, o.x + w * 0.14, o.y - w * 1.04, w * 0.13, o.color2);
  if (o.variant) circle(ctx, o.x, o.y - w * 0.4, w * 0.1, '#fff');
}

export function drawBellTower(ctx, o) {
  shadow(ctx, o);
  const w = o.s * 0.5;
  rect(ctx, o.x - w / 2, o.y - o.s * 0.95, w, o.s * 0.95, o.color);
  tri(ctx, o.x - w * 0.72, o.y - o.s * 0.95, o.x + w * 0.72, o.y - o.s * 0.95, o.x, o.y - o.s * 1.35, o.color2);
  ctx.beginPath(); ctx.arc(o.x, o.y - o.s * 0.72, w * 0.3, Math.PI, 0);
  ctx.lineTo(o.x + w * 0.3, o.y - o.s * 0.5); ctx.lineTo(o.x - w * 0.3, o.y - o.s * 0.5);
  ctx.closePath(); ctx.fillStyle = '#2c2440'; ctx.fill();
  circle(ctx, o.x, o.y - o.s * 0.62, w * 0.17, o.variant ? '#ffd166' : '#c9a44a');
  rect(ctx, o.x - w * 0.16, o.y - o.s * 0.34, w * 0.32, o.s * 0.34, '#3a2c20');
  circle(ctx, o.x, o.y - o.s * 1.42, o.s * 0.05, '#ffd166');
}

export function drawFountain(ctx, o) {
  shadow(ctx, o);
  ctx.beginPath(); ctx.ellipse(o.x, o.y - o.s * 0.1, o.s * 0.55, o.s * 0.17, 0, 0, Math.PI * 2);
  ctx.fillStyle = o.color; ctx.fill();
  ctx.beginPath(); ctx.ellipse(o.x, o.y - o.s * 0.14, o.s * 0.46, o.s * 0.12, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#a8dcf0'; ctx.fill();
  rect(ctx, o.x - o.s * 0.06, o.y - o.s * 0.62, o.s * 0.12, o.s * 0.5, o.color2);
  circle(ctx, o.x, o.y - o.s * 0.68, o.s * 0.11, o.color);
  ctx.strokeStyle = 'rgba(190,230,250,0.9)'; ctx.lineWidth = 3;
  for (const dir of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(o.x, o.y - o.s * 0.72);
    ctx.quadraticCurveTo(o.x + dir * o.s * 0.34, o.y - o.s * 0.8, o.x + dir * o.s * 0.42, o.y - o.s * 0.16);
    ctx.stroke();
  }
  if (o.variant) circle(ctx, o.x, o.y - o.s * 0.9, o.s * 0.07, '#ffd166');
}

export function drawSignpost(ctx, o) {
  shadow(ctx, o);
  line(ctx, o.x, o.y, o.x, o.y - o.s * 0.95, '#5a3d26', 5);
  const dir = o.flip ? -1 : 1;
  rect(ctx, dir > 0 ? o.x : o.x - o.s * 0.52, o.y - o.s * 0.92, o.s * 0.52, o.s * 0.16, o.color);
  rect(ctx, dir > 0 ? o.x - o.s * 0.44 : o.x, o.y - o.s * 0.68, o.s * 0.44, o.s * 0.15, o.color2);
  circle(ctx, o.x, o.y - o.s * 1.0, o.s * 0.06, '#ffd166');
  if (o.variant) circle(ctx, o.x + dir * o.s * 0.26, o.y - o.s * 0.84, o.s * 0.045, '#fff');
}

export function drawPumpkinPatch(ctx, o) {
  shadow(ctx, o);
  for (const [dx, sc] of [[-0.3, 0.75], [0.05, 1], [0.38, 0.6]]) {
    const x = o.x + dx * o.s, r = o.s * 0.24 * sc;
    ctx.beginPath(); ctx.ellipse(x, o.y - r * 0.8, r, r * 0.82, 0, 0, Math.PI * 2);
    ctx.fillStyle = o.color; ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, o.y - r * 0.8, r * 0.45, r * 0.8, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(120,50,0,0.45)'; ctx.lineWidth = 2; ctx.stroke();
    rect(ctx, x - 3, o.y - r * 1.75, 6, r * 0.35, '#2e7d46');
  }
  if (o.variant) circle(ctx, o.x + o.s * 0.05, o.y - o.s * 0.2, o.s * 0.05, '#ffe9a3');
}

export const OBJECT_PAINTERS = {
  lantern: drawLanternPost, pine: drawPineTree, tree: drawRoundTree, cottage: drawCottage,
  boat: drawBoat, stall: drawMarketStall, telescope: drawTelescope, dome: drawDome,
  flowers: drawFlowerBed, snowman: drawSnowman, mushroom: drawMushroomCluster,
  crates: drawCrateStack, barrel: drawBarrel, fence: drawFenceRun, kite: drawKite,
  gift: drawGiftBox, tower: drawBellTower, fountain: drawFountain, sign: drawSignpost,
  pumpkin: drawPumpkinPatch,
};
