export const W = 1280, H = 720;
const ok = (...v) => v.every(Number.isFinite);
const fs = (c, f, s, lw) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; if (lw) c.lineWidth = lw; c.stroke(); } };
export const hash = n => { if (!ok(n)) return 0; const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123; return x - Math.floor(x); };
export const rr = (c, x, y, w, h, r = 0, f, s, lw) => { if (!ok(x, y, w, h, r)) return; c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); fs(c, f, s, lw); };
export const vg = (c, stops, y0 = 0, y1 = H) => { if (!Array.isArray(stops) || !ok(y0, y1)) return 'rgba(0,0,0,0)'; const g = c.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, col]) => ok(o) && g.addColorStop(Math.max(0, Math.min(1, o)), col)); return g; };
export const ell = (c, x, y, rx, ry, f, s, lw) => { if (!ok(x, y, rx, ry) || rx <= 0 || ry <= 0) return; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); fs(c, f, s, lw); };
export const poly = (c, pts, f, s, lw) => { if (!Array.isArray(pts) || !pts.length) return; const p = typeof pts[0] === 'number' ? pts.reduce((a, v, i) => (i % 2 ? a[a.length - 1].push(v) : a.push([v]), a), []) : pts; if (p.some(q => !Array.isArray(q) || !ok(q[0], q[1]))) return; c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); fs(c, f, s, lw); };
export const glow = (c, x, y, r, col = '#fff') => { if (!ok(x, y, r) || r <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
export const line = (c, x1, y1, x2, y2, col = '#fff', w = 1) => { if (!ok(x1, y1, x2, y2, w)) return; c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore(); };

function drawSkySea(ctx, t, night) {
  ctx.fillStyle = vg(ctx, night
    ? [[0, '#070c20'], [0.55, '#122040'], [1, '#223659']]
    : [[0, '#1e2152'], [0.46, '#7a456b'], [0.8, '#d97b66'], [1, '#f4b56a']], 0, 450);
  ctx.fillRect(0, 0, W, 455);
  if (night) {
    for (let i = 0; i < 60; i++) {
      const a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * (1.8 + hash(i) * 3) + i * 5));
      ell(ctx, hash(i + 10) * W, hash(i + 90) * 370, 1 + hash(i + 5) * 1.4, 1 + hash(i + 5) * 1.4, `rgba(235,245,255,${a.toFixed(2)})`);
    }
    glow(ctx, 1060, 135, 130, 'rgba(180,210,255,0.28)');
    ell(ctx, 1060, 135, 28, 28, '#eef4ff');
    ell(ctx, 1070, 129, 24, 24, '#111d3a');
  } else {
    glow(ctx, 1060, 440, 260, 'rgba(255,170,95,0.38)');
    glow(ctx, 1060, 440, 110, 'rgba(255,225,155,0.62)');
    ell(ctx, 1060, 440, 38, 38, 'rgba(255,244,205,0.92)');
  }
  for (let i = 0; i < 5; i++) {
    const cx = ((i * 285 + t * (7 + i * 2.5)) % (W + 380)) - 190, cy = 78 + i * 62, rw = 125 + hash(i + 3) * 85;
    ell(ctx, cx, cy + 8, rw * 0.9, 14 + i * 2, night ? 'rgba(120,155,205,0.12)' : 'rgba(255,195,135,0.24)');
    ell(ctx, cx, cy, rw, 22 + i * 2, night ? 'rgba(30,48,82,0.34)' : 'rgba(115,65,98,0.26)');
    ell(ctx, cx - rw * 0.35, cy - 6, rw * 0.55, 18, night ? 'rgba(42,62,98,0.28)' : 'rgba(165,92,110,0.22)');
  }
  if (!night) {
    ctx.strokeStyle = 'rgba(48,26,46,0.7)'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 7; i++) {
      const bx = ((140 + i * 52 + t * 26) % (W + 120)) - 60, by = 165 + (i % 3) * 22 + Math.sin(t * 2 + i) * 7, fl = Math.sin(t * 7 + i * 1.5) * 4;
      ctx.beginPath(); ctx.moveTo(bx - 9, by + fl); ctx.quadraticCurveTo(bx - 4, by - 5, bx, by); ctx.quadraticCurveTo(bx + 4, by - 5, bx + 9, by + fl); ctx.stroke();
    }
  }
  ctx.fillStyle = vg(ctx, night
    ? [[0, '#0c1d30'], [0.45, '#0a2a3d'], [1, '#061622']]
    : [[0, '#2c5f73'], [0.45, '#1c4d60'], [1, '#0e2b3a']], 445, H);
  ctx.fillRect(0, 445, W, H - 445);
  for (let i = 0; i < 42; i++) {
    const sx = (hash(i + 200) * W + t * (10 + hash(i) * 14)) % W, sy = 456 + hash(i + 300) * 240;
    const al = (0.12 + 0.25 * (0.5 + 0.5 * Math.sin(t * 3 + i * 2))).toFixed(2);
    line(ctx, sx, sy, sx + 10 + hash(i + 50) * 22, sy, night ? `rgba(170,215,245,${al})` : `rgba(255,215,165,${al})`, 1.4);
  }
  for (let i = 0; i < 18; i++) {
    const gy = 452 + i * 13, gw = 16 + i * 4.5 + Math.sin(t * 3 + i) * 9;
    ell(ctx, 1060 + Math.sin(t * 2 + i * 1.3) * 14, gy, gw, 2.2, night ? 'rgba(180,215,255,0.16)' : 'rgba(255,210,130,0.26)');
  }
  ctx.strokeStyle = night ? 'rgba(170,210,235,0.22)' : 'rgba(255,235,210,0.28)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(0, 565); ctx.bezierCurveTo(340, 548, 720, 588, W, 558); ctx.stroke();
  const sx = 1045, sy = 452;
  poly(ctx, [[sx - 28, sy], [sx + 26, sy], [sx + 20, sy + 9], [sx - 22, sy + 9]], 'rgba(16,24,38,0.88)');
  poly(ctx, [[sx - 12, sy - 6], [sx + 10, sy - 6], [sx + 12, sy], [sx - 14, sy]], 'rgba(24,34,52,0.88)');
  line(ctx, sx - 2, sy - 6, sx - 2, sy - 26, 'rgba(20,28,44,0.85)', 1.5);
  line(ctx, sx + 8, sy - 6, sx + 8, sy - 18, 'rgba(20,28,44,0.85)', 1.2);
  for (let i = 0; i < 4; i++) ell(ctx, sx - 12 + i * 8, sy + 4, 1.6, 1.6, 'rgba(255,205,115,0.9)');
  ell(ctx, sx, sy + 14, 24, 4, 'rgba(12,20,34,0.35)');
  ell(ctx, sx, sy + 16, 14, 2, 'rgba(255,190,100,0.18)');
}
function drawLand(ctx, view, t, night) {
  ctx.save();
  const d = night ? 0.38 : 1;
  const rgba = (r, g, b, a = 1) => `rgba(${(r * d) | 0},${(g * d) | 0},${(b * d) | 0},${a})`;
  const ridgeY = x => 478 + (x / W) * 172 + Math.sin(x * 0.0055) * 26 - Math.cos(x * 0.0025) * 14;
  // Base grassy headland
  ctx.beginPath();
  ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 32) ctx.lineTo(x, ridgeY(x));
  ctx.lineTo(W, H);
  ctx.closePath();
  const g1 = ctx.createLinearGradient(0, 460, 0, H);
  g1.addColorStop(0, rgba(72, 114, 58, 0.96));
  g1.addColorStop(0.45, rgba(46, 82, 42, 0.98));
  g1.addColorStop(1, rgba(24, 46, 28, 1));
  ctx.fillStyle = g1;
  ctx.fill();
  // Painterly translucent moss & contour layers
  for (let k = 0; k < 3; k++) {
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 48) ctx.lineTo(x, ridgeY(x) + 18 + k * 28 + Math.sin(x * 0.01 + k * 2) * 12);
    ctx.lineTo(W, H);
    ctx.fillStyle = k === 1 ? rgba(96, 128, 56, 0.22) : rgba(20, 44, 26, 0.28);
    ctx.fill();
  }
  // Dusk rim light along cliff crest
  ctx.beginPath();
  for (let x = 0; x <= W; x += 24) x ? ctx.lineTo(x, ridgeY(x) + 1) : ctx.moveTo(x, ridgeY(x) + 1);
  ctx.strokeStyle = night ? 'rgba(130,165,220,0.22)' : 'rgba(255,182,118,0.42)';
  ctx.lineWidth = 4;
  ctx.stroke();
  // Shingle shore bottom-right + pebble dots
  ctx.beginPath();
  ctx.moveTo(640, H); ctx.quadraticCurveTo(880, 628, W, 636); ctx.lineTo(W, H); ctx.closePath();
  const sg = ctx.createLinearGradient(760, 635, W, H);
  sg.addColorStop(0, rgba(132, 122, 108, 0.78)); sg.addColorStop(1, rgba(84, 78, 72, 0.95));
  ctx.fillStyle = sg; ctx.fill();
  for (let i = 0; i < 95; i++) {
    const sx = 680 + hash(i * 1.7) * 600, sy = 648 + hash(i * 3.1) * 70;
    ctx.fillStyle = i % 3 ? rgba(155, 146, 132, 0.45) : rgba(62, 58, 54, 0.5);
    ctx.beginPath(); ctx.ellipse(sx, sy, 2 + hash(i * 5) * 4, 1.3 + hash(i * 7) * 2.2, hash(i) * 3, 0, 7); ctx.fill();
  }
  // Curving stone path (300,615) -> (800,620)
  for (let i = 0; i <= 18; i++) {
    const u = i / 18, px = 300 + u * 500, py = 615 + u * 5 - Math.sin(u * Math.PI) * 24;
    const rx = 18 + hash(i * 4.1) * 11, ry = 6 + hash(i * 2.3) * 4;
    ctx.fillStyle = rgba(42, 40, 36, 0.42);
    ctx.beginPath(); ctx.ellipse(px + 2, py + 3, rx, ry, 0.08, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(154 + (hash(i) * 26) | 0, 146, 134, 0.84);
    ctx.beginPath(); ctx.ellipse(px, py, rx * 0.92, ry * 0.88, -0.05, 0, 7); ctx.fill();
  }
  // Tide pool (210,668) rx140 ry34: sky reflection + sparkles + starfish
  ctx.fillStyle = rgba(38, 46, 36, 0.65);
  ctx.beginPath(); ctx.ellipse(210, 668, 146, 38, 0, 0, 7); ctx.fill();
  const pg = ctx.createLinearGradient(210, 634, 210, 702);
  pg.addColorStop(0, night ? 'rgba(34,54,94,0.88)' : 'rgba(232,158,128,0.82)');
  pg.addColorStop(0.55, night ? 'rgba(20,34,62,0.92)' : 'rgba(116,144,176,0.85)');
  pg.addColorStop(1, rgba(24, 48, 58, 0.94));
  ctx.fillStyle = pg;
  ctx.beginPath(); ctx.ellipse(210, 668, 140, 34, 0, 0, 7); ctx.fill();
  for (let i = 0; i < 14; i++) {
    const a = hash(i * 9.1) * 6.28, r = Math.sqrt(hash(i * 3.7));
    const sp = 0.25 + 0.75 * Math.max(0, Math.sin(t * 2.8 + i * 1.9));
    ctx.fillStyle = `rgba(255,244,210,${(sp * (night ? 0.55 : 0.85)).toFixed(2)})`;
    ctx.beginPath(); ctx.ellipse(210 + Math.cos(a) * 124 * r, 668 + Math.sin(a) * 26 * r, 2.5 * sp, 1.1, 0, 0, 7); ctx.fill();
  }
  ctx.fillStyle = rgba(226, 98, 64, 0.9);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? 4.5 : 12, ang = i * Math.PI / 5 - 0.3;
    i ? ctx.lineTo(256 + Math.cos(ang) * rad, 675 + Math.sin(ang) * rad * 0.55) : ctx.moveTo(256 + Math.cos(ang) * rad, 675 + Math.sin(ang) * rad * 0.55);
  }
  ctx.closePath(); ctx.fill();
  // Rocks with highlights
  const rocks = [[78,648,26,15],[342,658,22,13],[122,692,18,10],[745,654,28,16],[892,668,24,13],[1045,676,30,15],[520,575,18,10]];
  for (const [rx, ry, rw, rh] of rocks) {
    ctx.fillStyle = rgba(58, 56, 54, 0.92);
    ctx.beginPath(); ctx.ellipse(rx, ry, rw, rh, 0.1, 0, 7); ctx.fill();
    ctx.fillStyle = night ? 'rgba(130,148,176,0.22)' : 'rgba(255,210,168,0.34)';
    ctx.beginPath(); ctx.ellipse(rx - rw * 0.24, ry - rh * 0.28, rw * 0.55, rh * 0.4, -0.2, 0, 7); ctx.fill();
  }
  // ~120 swaying grass tufts + wildflower dots
  for (let i = 0; i < 120; i++) {
    const gx = hash(i * 11.3) * 930, topY = ridgeY(gx) + 6;
    const gy = topY + hash(i * 17.9) * (H - topY - 10);
    if (((gx - 210) / 150) ** 2 + ((gy - 668) / 40) ** 2 < 1) continue;
    const sw = Math.sin(t * 2 + gx * 0.018 + i) * 4.5, h = 9 + hash(i * 5.3) * 11;
    ctx.strokeStyle = i % 2 ? rgba(88, 134, 58, 0.72) : rgba(54, 96, 44, 0.78);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(gx, gy); ctx.quadraticCurveTo(gx + sw * 0.5, gy - h * 0.6, gx + sw, gy - h);
    ctx.moveTo(gx + 3, gy); ctx.quadraticCurveTo(gx + 3 + sw * 0.4, gy - h * 0.5, gx + 5 + sw * 0.8, gy - h * 0.82);
    ctx.stroke();
    if (hash(i * 23.1) > 0.74) {
      ctx.fillStyle = i % 3 === 0 ? rgba(255, 224, 110, 0.9) : i % 3 === 1 ? rgba(248, 240, 232, 0.88) : rgba(226, 146, 198, 0.85);
      ctx.beginPath(); ctx.arc(gx + sw * 0.85, gy - h * 0.9, 2.1, 0, 7); ctx.fill();
    }
  }
  // Fence posts + rope along path
  const posts = [];
  for (let i = 0; i < 7; i++) {
    const u = i / 6, fx = 285 + u * 525, fy = 596 + u * 6 - Math.sin(u * Math.PI) * 26;
    posts.push([fx, fy]);
    ctx.fillStyle = rgba(76, 56, 40, 0.95);
    ctx.fillRect(fx - 3, fy - 34, 6, 36);
    ctx.fillStyle = rgba(145, 112, 82, 0.45);
    ctx.fillRect(fx - 3, fy
- 34, 2, 34);
  }
  ctx.strokeStyle = 'rgba(168,140,104,0.85)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let i = 0; i < posts.length - 1; i++) {
    const [x1, y1] = posts[i], [x2, y2] = posts[i + 1];
    ctx.moveTo(x1, y1 - 24);
    ctx.quadraticCurveTo((x1 + x2) * 0.5, (y1 + y2) * 0.5 - 14, x2, y2 - 24);
    ctx.moveTo(x1, y1 - 12);
    ctx.quadraticCurveTo((x1 + x2) * 0.5, (y1 + y2) * 0.5 - 4, x2, y2 - 12);
  }
  ctx.stroke();
}
function drawLighthouse(ctx, view, t, night) {
  const cx = 820, by = 618, ty = 242, ly = 205, th = by - ty;
  const hw = y => 59 - ((by - y) / th) * 17;
  for (let i = 0; i < 9; i++) {
    const rx = cx - 95 + i * 24 + (hash(i, 1) - 0.5) * 14, ry = by + 6 + hash(i, 2) * 14;
    ell(ctx, rx, ry, 26 + hash(i, 3) * 16, 12 + hash(i, 4) * 8, night ? '#1b2029' : '#4a4e54');
  }
  poly(ctx, [[cx - 68, by + 6], [cx + 68, by + 6], [cx + 62, by - 10], [cx - 62, by - 10]], night ? '#2c313a' : '#7b7c78');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - 59, by); ctx.lineTo(cx + 59, by); ctx.lineTo(cx + 42, ty); ctx.lineTo(cx - 42, ty); ctx.closePath();
  ctx.clip();
  const bands = 6, bh = th / bands;
  for (let i = 0; i < bands; i++) {
    ctx.fillStyle = i % 2 === 0 ? (night ? '#6e2220' : '#c83e32') : (night ? '#8e9399' : '#ebe6dc');
    ctx.fillRect(cx - 62, ty + i * bh, 124, bh + 1);
  }
  const sg = ctx.createLinearGradient(cx - 59, 0, cx + 59, 0);
  sg.addColorStop(0, 'rgba(10,14,24,0.45)'); sg.addColorStop(0.35, 'rgba(255,250,240,0.12)');
  sg.addColorStop(0.75, 'rgba(10,14,24,0.15)'); sg.addColorStop(1, 'rgba(8,12,22,0.55)');
  ctx.fillStyle = sg; ctx.fillRect(cx -
62, ty, 124, th);
  ctx.restore();
  for (let i = 0; i < 3; i++) {
    const wy = ty + th * (0.22 + i * 0.24);
    ctx.fillStyle = night ? '#f7d37e' : '#26303d';
    ctx.fillRect(cx - 5, wy - 7, 10, 14);
    ctx.strokeStyle = night ? '#1b2029' : '#d8d3c8';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx - 5, wy - 7, 10, 14);
  }
  ctx.fillStyle = night ? '#232830' : '#3a3f47';
  ctx.fillRect(cx - 50, ty - 8, 100, 10);
  ctx.strokeStyle = night ? '#3c434f' : '#252930';
  ctx.lineWidth = 2;
  ctx.strokeRect(cx - 48, ty - 22, 96, 14);
  ctx.fillStyle = night ? '#fff2b2' : '#d6e6f2';
  ctx.fillRect(cx - 28, ly - 16, 56, ty - ly + 8);
  ctx.strokeStyle = night ? '#232830' : '#3a3f47';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(cx - 28, ly - 16, 56, ty - ly + 8);
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath(); ctx.moveTo(cx + i * 14, ly - 16); ctx.lineTo(cx + i * 14, ty - 8); ctx.stroke();
  }
  poly(ctx, [[cx - 34, ly - 16], [cx + 34, ly - 16], [cx + 16, ly - 38], [cx - 16, ly - 38]], night ? '#5e1d1b' : '#b8352a');
  ell(ctx, cx, ly - 38, 16, 6, night ? '#5e1d1b' : '#b8352a');
  ctx.beginPath(); ctx.moveTo(cx, ly - 44); ctx.lineTo(cx, ly - 58); ctx.stroke();
  if (night) {
    const bg = ctx.createRadialGradient(cx, ly, 4, cx, ly, 95);
    bg.addColorStop(0, 'rgba(255,244,185,0.75)');
    bg.addColorStop(1, 'rgba(255,244,185,0)');
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.arc(cx, ly, 95, 0, Math.PI * 2); ctx.fill();
  }
}
function drawCottageProps(ctx, view, t, night) {
  const f = (view && view.flags) || {}, s = Math.sin(t * 2);
  ctx.save();
  // Cottage soft shadow & stone walls (x110..400, y400..605)
  ell(ctx, 255, 608, 165, 16, 'rgba(10,12,18,0.35)');
  rr(ctx, 110, 400, 290, 205, 4, '#6b675e', '#3e3a33');
  for (let i = 0; i < 24; i++) {
    const sx = 118 + (hash(i, 1) * 260) | 0, sy = 408 + (hash(i, 2) * 185) | 0;
    rr(ctx, sx, sy, 18 + (i % 3) * 6, 10, 2, i % 2 ? '#5a564e' : '#78746a');
  }
  // Chimney & animated smoke puffs
  rr(ctx, 145, 295, 34, 75, 2, '#5c554d', '#332e29');
  for (let i = 0; i < 4; i++) {
    const p = ((t * 0.35 + i * 0.25) % 1), px = 162 + Math.sin(t + i) * 10 + p * 22, py = 290 - p * 65;
    ell(ctx, px, py, 8 + p * 12, 6 + p * 8, `rgba(215,220,225,${0.45 * (1 - p)})`);
  }
  // Slate pitched roof
  poly(ctx, [[95, 405], [255, 315], [415, 405]], '#3a424d', '#22272e');
  for (let y = 335; y < 400; y += 16) line(ctx, 255 - (y - 315) * 1.6, y, 255 + (y - 315) * 1.6, y, 'rgba(20,24,30,0.35)', 1.5);
  // Wooden door & wall lantern
  rr(ctx, 295, 485, 58, 120, 3, '#5c3a24', '#2e1b0f');
  ell(ctx, 342, 548, 3.5, 3.5, '#d4af37');
  glow(ctx, 275, 495, night ? 75 : 42, 'rgba(255,190,95,0.45)');
  rr(ctx, 270, 488, 10, 14, 2, '#ffcf70', '#2a221b');
  // Warm lit window with curtains + flower box
  glow(ctx, 195, 475, night ? 85 : 45, 'rgba(255,195,100,0.35)');
  rr(ctx, 155, 440, 80, 70, 3, '#ffcf75', '#3b2c20');
  poly(ctx, [[155, 440], [178, 440], [166, 510], [155, 510]], '#8c2d2d');
  poly(ctx, [[235, 440], [212, 440], [224, 510], [235, 510]], '#8c2d2d');
  line(ctx, 195, 440, 195, 510, '#3b2c20', 3);
  line(ctx, 155, 475, 235, 475, '#3b2c20', 3);
  rr(ctx, 148, 510, 94, 16, 2, '#5a3b26', '#2e1d12');
  for (let i = 0; i < 6; i++) ell(ctx, 158 + i * 14, 508, 5, 4, i % 2 ? '#e85d75' : '#f2c14e');
  // Lean-to shed (x400..500) & oil drum (430..475, 520..600)
  poly(ctx, [[400, 465], [505, 488], [505, 602], [400, 602]], '#585046', '#322d27');
  poly(ctx, [[398, 465], [512, 488], [512, 496], [398, 473]], '#3b4248', '#22262a');
  rr(ctx, 430, 520, 45, 80, 4, '#24472e', '#132618');
  line(ctx, 430, 545, 475, 545, '#172e1d', 3);
  line(ctx, 430, 575, 475, 575, '#172e1d', 3);
  rr(ctx, 473, 582, 8, 5, 1, '#998866');
  if (!f.oilFull) { rr(ctx, 482, 575, 16, 24, 2, '#9e3229', '#4a1712'); line(ctx, 495, 575, 504, 566, '#7a7a7a', 2.5); }
  // Red mailbox on post at (535,545)
  rr(ctx, 531, 545, 8, 60, 1, '#4a3525');
  rr(ctx, 520, 522, 30, 24, 6, '#b82828', '#5c1212');
  rr(ctx, 525, 528, 16, 4, 1, '#2a0808');
  if (!f.letterRead) line(ctx, 546, 532, 546, 514, '#e6b800', 3);
  // Washing line with fluttering scarf between cottage and post (535)
  line(ctx, 400, 435, 535, 522, 'rgba(220,215,205,0.7)', 1.2);
  poly(ctx, [[455, 470], [478, 485], [474 + s * 6, 522], [452 + s * 4, 516]], '#c94c4c', '#7a2929');
  // Crates, coiled rope & path lantern
  rr(ctx, 565, 575, 34, 30, 2, '#7d5a38', '#422e1b');
  rr(ctx, 572, 551, 24, 24, 2, '#8c6642', '#422e1b');
  ell(ctx, 618, 602, 16, 7, '#a89068', '#5e4e35');
  glow(ctx, 650, 595, night ? 55 : 28, 'rgba(255,185,85,0.4)');
  rr(ctx, 645, 588, 10, 14, 2, '#ffcf70', '#2b241d');
  // Rowboat bottom-right (x965..1225, y585..670)
  ell(ctx, 1095, 668, 130, 16, 'rgba(10,12,18,0.4)');
  poly(ctx, [[965, 610], [1030, 588], [1225, 598], [1190, 662], [1010, 665]], '#5e432c', '#2e1f12');
  line(ctx, 985, 628, 1208, 622, '#3d2a1a', 2);
  line(ctx, 1000, 646, 1195, 642, '#3d2a1a', 2);
  if (f.crankTaken) {
    poly(ctx, [[1050, 595], [1115, 595], [1100, 625], [1055, 622]], '#47594f', '#242e29');
    line(ctx, 1130, 612, 1152, 604, '#8a9499', 4);
  } else {
    poly(ctx, [[1045, 594], [1175, 598], [1165, 632], [1040, 628]], '#47594f', '#242e29');
  }
  line(ctx, 1020, 605, 1185, 648, '#9c784c', 4);
  // Rope to post & gull at (945,560)
  rr(ctx, 938, 560, 14, 72, 2, '#4f3a27', '#291d12');
  line(ctx, 945, 588, 975, 612, '#a89068', 2.5);
  ell(ctx, 945, 550, 11, 7, '#e8ecee', '#9aa3a8');
  ell(ctx, 952 + s * 1.5, 540, 5.5, 5, '#ffffff', '#9aa3a8');
  poly(ctx, [[957 + s * 1.5, 539], [965 + s * 1.5, 541], [957 + s * 1.5, 543]], '#e6a822');
  ctx.restore();
}
function drawLampRoom(ctx, view, t) {
  const lit = view && view.flags && view.flags.lampLit;
  const wg = ctx.createRadialGradient(640, 320, 60, 640, 360, 740);
  wg.addColorStop(0, lit ? '#3d332a' : '#262d3a'); wg.addColorStop(1, '#12161f');
  ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
  for (let r = 0; r < 10; r++) {
    const y = r * 54, off = (r % 2) * 45;
    for (let c = -1; c < 15; c++) {
      const x = c * 92 + off, v = hash(r * 17 + c);
      ctx.fillStyle = `rgba(${28 + v * 16},${33 + v * 14},${44 + v * 16},0.45)`;
      ctx.fillRect(x + 2, y + 2, 88, 50);
    }
    line(ctx, 0, y, W, y, 'rgba(10,12,18,0.45)', 2);
  }
  const wins = [[170, 260, 120, 180], [640, 210, 130, 190], [1110, 260, 120, 180]];
  wins.forEach(([wx, wy, ww, wh], idx) => {
    ctx.save(); ctx.beginPath(); ctx.arc(wx, wy, ww / 2, Math.PI, 0);
    ctx.lineTo(wx + ww / 2, wy + wh); ctx.lineTo(wx - ww / 2, wy + wh); ctx.closePath(); ctx.clip();
    const sg = ctx.createLinearGradient(0, wy - ww / 2, 0, wy + wh);
    sg.addColorStop(0, '#182238'); sg.addColorStop(0.65, '#3b4a68'); sg.addColorStop(1, '#111926');
    ctx.fillStyle = sg; ctx.fillRect(wx - ww / 2, wy - ww / 2, ww, wh + ww / 2);
    ctx.fillStyle = '#0c1524'; ctx.fillRect(wx - ww / 2, wy + wh * 0.55, ww, wh * 0.45);
    if (idx === 0) glow(ctx, wx + 18, wy + wh * 0.53, 8, 'rgba(255,200,110,0.85)');
    for (let i = 0; i < 16; i++) {
      const rx = wx - ww / 2 + ((hash(i * 9 + idx) * ww + t * 90) % ww);
      const ry = wy - ww / 2 + ((hash(i * 5 + idx) * (wh + 60) + t * 260) % (wh + 60));
      line(ctx, rx, ry, rx - 6, ry + 18, 'rgba(170,200,235,0.35)', 1.2);
    }
    ctx.restore();
    ctx.strokeStyle = '#181c24'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(wx, wy, ww / 2, Math.PI, 0); ctx.stroke();
    line(ctx, wx - ww / 2, wy, wx - ww / 2, wy + wh, '#181c24', 8);
    line(ctx, wx + ww / 2, wy, wx + ww / 2, wy + wh, '#181c24', 8);
  });
  ctx.fillStyle = '#241b16'; ctx.fillRect(0, 530, W, 190);
  for (let i = 0; i < 10; i++) line(ctx, 0, 535 + i * 20, W, 535 + i * 20, 'rgba(10,7,5,0.55)', 2);
  rr(ctx, 760, 545, 130, 55, 4, '#1b1410', '#0e0a08', 2);
  ell(ctx, 640, 625, 195, 58, '#4a2622', '#2b1412', 4);
  ell(ctx, 640, 625, 160, 44, '#5e322a', '#7a4938', 2);
  rr(ctx, 330, 250, 120, 10, 2, '#3a2a20'); rr(ctx, 330, 315, 120, 10, 2, '#3a2a20');
  for (let i = 0; i < 4; i++) rr(ctx, 345 + i * 24, 224, 14, 26, 3, i % 2 ? '#3e5e52' : '#5e4332');
  for (let i = 0; i < 3; i++) line(ctx, 880 + i * 22, 240, 880 + i * 22, 295, '#59616e', 4);
  glow(ctx, 470, 240, 55, 'rgba(255,175,85,0.45)');
  rr(ctx, 462, 228, 16, 24, 4, '#ffb85c', '#5a4024', 2);
  rr(ctx, 595, 430, 90, 95, 8, '#7a5a2b', '#3a2812', 3);
  ell(ctx, 640, 430, 45, 12, '#9c783c', '#3a2812', 2);
  line(ctx, 640, 400, 640, 430, '#8a6832', 10);
  line(ctx, 595, 480, 555, 515, '#5c4b32', 6);
  ell(ctx, 705, 470, 22, 22, 'rgba(0,0,0,0)', '#9e7b3e', 4);
  ell(ctx, 620, 475, 12, 12, '#d8d2c5', '#3a2812', 2);
  if (lit) {
    glow(ctx, 640, 330, 290, 'rgba(255,195,95,0.55)');
    poly(ctx, [[640, 330], [100, 160], [100, 430]], 'rgba(255,210,120,0.12)');
    poly(ctx, [[640, 330], [1180, 160], [1180, 430]], 'rgba(255,210,120,0.12)');
  }
  ell(ctx, 640, 330, 74, 92, lit ? 'rgba(255,220,140,0.35)' : 'rgba(110,140,170,0.22)', '#8f6b32', 4);
  for (let r = 1; r <= 4; r++) ell(ctx, 640, 330, r * 15, r * 19, 'rgba(0,0,0,0)', lit ? 'rgba(255,235,175,0.7)' : 'rgba(170,200,225,0.45)', 2);
  if (lit) glow(ctx, 640, 330, 45, 'rgba(255,245,200,0.95)');
  line(ctx, 300, 520, 300, 625, '#3b281c', 10);
  poly(ctx, [[250, 505], [350, 505], [360, 535], [240, 535]], '#4d3525', '#241710', 2);
  poly(ctx, [[262, 508], [338, 508], [344, 528], [256, 528]], '#e6dcc5', '#8a7a60', 1);
  line(ctx, 300, 508, 300, 528, '#9a8b72', 1.5);
  const br = Math.sin(t * 2) * 2.5;
  ell(ctx, 980, 610, 48, 22, '#6b2f2b', '#3b1816', 2);
  ell(ctx, 980, 594 + br * 0.4, 28, 16 + br * 0.4, '#2a2d36', '#15171c', 2);
  ell(ctx, 960, 590 + br * 0.3, 12, 11, '#2a2d36', '#15171c', 2);
  poly(ctx, [[952, 582], [956, 573], [961, 582]], '#2a2d36');
  poly(ctx, [[962, 582], [967, 573], [971, 582]], '#2a2d36');
}
function drawWren(ctx, view, t) {
  const w = view.wren;
  if (!w) return;
  const sc = (view.scene === 'lamp' ? 170 : 155) / 155;
  ctx.save();
  ctx.translate(w.x, w.y);
  ctx.scale(w.dir * sc, sc);
  ell(ctx, 0, 0, 22, 6, 'rgba(0,0,0,0.28)');
  const walk = w.walking ? Math.sin(w.walkPhase) : 0;
  const bob = w.walking ? Math.abs(Math.sin(w.walkPhase)) * -4 : Math.sin(t * 2.5) * 1.5;
  ctx.translate(0, bob);
  for (const s of [-1, 1]) {
    const lx = s * walk * 13;
    line(ctx, 0, -45, lx, -10, '#2a2d34', 8);
    rr(ctx, lx - 5, -12, 13, 9, 3, '#1e1a18');
  }
  const fl = Math.sin(t * 6) * 5;
  poly(ctx, [[-4, -108], [-28 - fl, -96 + fl], [-34 - fl, -86 + fl], [-6, -98]], '#d9a326');
  poly(ctx, [[-12, -106], [10, -106], [22, -40], [-24, -40]], '#1b6b6b');
  poly(ctx, [[-6, -106], [8, -106], [14, -42], [-10, -42]], '#238484');
  line(ctx, -8, -104, 12, -56, '#6e4726', 3);
  rr(ctx, 4, -62, 16, 14, 3, '#8a5a32');
  ell(ctx, 2, -124, 13, 15, '#f2c6a0');
  poly(ctx, [[-14, -126], [-12, -142], [6, -142], [14, -130], [2, -126], [-4, -110], [-14, -112]], '#261c19');
  ell(ctx, 8, -125, 2, 2.5, '#1a1a1a');
  rr(ctx, -6, -110, 16, 8, 3, '#d9a326');
  line(ctx, -2, -98, -walk * 12, -62, '#1e7676', 8);
  ell(ctx, -walk * 12, -60, 4, 4, '#f2c6a0');
  ctx.restore();
}

export function drawItemIcon(ctx, itemId, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  const r = s * 0.38;
  if (itemId === 'key') {
    ell(ctx, -r * 0.45, 0, r * 0.35, r * 0.35, null, '#d4a843', 3);
    line(ctx, -r * 0.1, 0, r * 0.8, 0, '#d4a843', 3);
    line(ctx, r * 0.45, 0, r * 0.45, r * 0.3, '#d4a843', 3);
    line(ctx, r * 0.75, 0, r * 0.75, r * 0.3, '#d4a843', 3);
  } else if (itemId === 'matches') {
    rr(ctx, -r * 0.7, -r * 0.45, r * 1.4, r * 0.9, 3, '#a83232');
    rr(ctx, -r * 0.5, -r * 0.3, r, r * 0.6, 2, '#e8d8b8');
    line(ctx, -r * 0.2, -r * 0.45, -r * 0.2, -r * 0.85, '#e0c080', 2);
    ell(ctx, -r * 0.2, -r * 0.9, 3, 3, '#d9381e');
  } else if (itemId === 'letter') {
    rr(ctx, -r * 0.8, -r * 0.55, r * 1.6, r * 1.1, 2, '#f2e6cf');
    poly(ctx, [[-r * 0.8, -r * 0.55], [0, r * 0.1], [r * 0.8, -r * 0.55]], null, '#c9b899', 1.5);
    rr(ctx, r * 0.3, -r * 0.4, r * 0.35, r * 0.35, 1, '#c44536');
  } else if (itemId === 'crank') {
    line(ctx, -r * 0.6, r * 0.4, r * 0.2, r * 0.4, '#8a96a3', 4);
    line(ctx, r * 0.2, r * 0.4, r * 0.2, -r * 0.4, '#8a96a3', 4);
    line(ctx, r * 0.2, -r * 0.4, r * 0.7, -r * 0.4, '#8c5832', 6);
  } else if (itemId === 'oilcan') {
    poly(ctx, [[-r * 0.5, r * 0.5], [r * 0.4, r * 0.5], [r * 0.2, -r * 0.3], [-r * 0.3, -r * 0.3]], '#c98838');
    line(ctx, r * 0.15, -r * 0.2, r * 0.85, -r * 0.65, '#c98838', 3);
    ell(ctx, -r * 0.5, 0, r * 0.25, r * 0.3, null, '#a86c24', 2.5);
  } else if (itemId === 'shell') {
    ell(ctx, 0, 0, r * 0.7, r * 0.55, '#e8c4b8');
    ell(ctx, r * 0.15, 0, r * 0.38, r * 0.3, null, '#c98a78', 2);
    ell(ctx, r * 0.22, 0, r * 0.15, r * 0.12, '#c98a78');
  }
  ctx.restore();
}

export function drawScene(ctx, view, t) {
  if (view.scene === 'lamp') {
    drawLampRoom(ctx, view, t);
  } else {
    const night = view.scene === 'ending';
    drawSkySea(ctx, t, night);
    drawLand(ctx, view, t, night);
    drawCottageProps(ctx, view, t, night);
    drawLighthouse(ctx, view, t, night);
  }
  for (const h of (view.hotspots || [])) {
    const p = 0.5 + 0.5 * Math.sin(t * 4 + h.x);
    glow(ctx, h.x + h.w / 2, h.y + 6, 4 + p * 3, 'rgba(255,235,160,' + (0.4 + p * 0.4) + ')');
    if (view.hover === h.id) {
      ctx.strokeStyle = 'rgba(255,230,140,0.85)';
      ctx.lineWidth = 2;
      rr(ctx, h.x, h.y, h.w, h.h, 8, null, true);
      glow(ctx, h.x + h.w * (0.2 + 0.6 * p), h.y + 4, 5, 'rgba(255,255,220,0.9)');
    }
  }
  drawWren(ctx, view, t);
}
