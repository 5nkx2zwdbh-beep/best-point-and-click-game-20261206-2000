// Emberwick Light — all artwork is painted with canvas paths at runtime.
// No image files: the harbour, the lamp room, Wren and every prop are drawn
// from the shapes below, so the game runs from its own files alone.

export const W = 1280;
export const H = 720;
export const SCENE_H = 560;

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function blob(ctx, cx, cy, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

function skyGradient(ctx, top, mid, low) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, low);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, SCENE_H);
}

function cloud(ctx, x, y, s, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  blob(ctx, x, y, 90 * s, 26 * s, color);
  blob(ctx, x + 60 * s, y + 8 * s, 70 * s, 20 * s, color);
  blob(ctx, x - 64 * s, y + 10 * s, 62 * s, 18 * s, color);
  blob(ctx, x + 8 * s, y - 16 * s, 58 * s, 22 * s, color);
  ctx.restore();
}

function seaBand(ctx, y, h, base, foam, time, chop) {
  ctx.fillStyle = base;
  ctx.fillRect(0, y, W, h);
  ctx.strokeStyle = foam;
  ctx.lineWidth = 2;
  for (let row = 0; row < 5; row++) {
    const yy = y + 14 + row * (h / 5);
    ctx.globalAlpha = 0.16 + row * 0.05;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const wave = Math.sin(x * 0.02 + time * 1.6 + row * 1.7) * chop;
      if (x === 0) ctx.moveTo(x, yy + wave);
      else ctx.lineTo(x, yy + wave);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function lighthouseTower(ctx, state, time) {
  // Tower body, tapered, with Emberwick's red bands.
  poly(ctx, [[1118, 470], [1140, 120], [1246, 120], [1264, 470]], "#e8e0d0");
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(1118, 470);
  ctx.lineTo(1140, 120);
  ctx.lineTo(1246, 120);
  ctx.lineTo(1264, 470);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = "#b33a3a";
  ctx.fillRect(1100, 196, 190, 58);
  ctx.fillRect(1100, 330, 190, 62);
  ctx.fillStyle = "rgba(40,30,60,0.18)";
  ctx.fillRect(1216, 110, 60, 370);
  ctx.restore();
  // Gallery and lamp room cap.
  ctx.fillStyle = "#2c3247";
  ctx.fillRect(1126, 104, 134, 16);
  for (let i = 0; i < 7; i++) ctx.fillRect(1132 + i * 19, 84, 4, 22);
  ctx.fillRect(1126, 80, 134, 6);
  const lampGlow = state.lit ? 0.95 : 0.25;
  const lg = ctx.createRadialGradient(1193, 56, 4, 1193, 56, 46);
  lg.addColorStop(0, `rgba(255,214,120,${lampGlow})`);
  lg.addColorStop(1, "rgba(255,170,60,0)");
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.arc(1193, 56, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = state.lit ? "#ffd678" : "#5a6076";
  rr(ctx, 1168, 34, 50, 46, 6);
  ctx.fill();
  ctx.strokeStyle = "#23283c";
  ctx.lineWidth = 4;
  ctx.strokeRect(1168, 34, 50, 46);
  poly(ctx, [[1158, 36], [1193, 6], [1228, 36]], "#8c2f35");
  if (state.lit) {
    const sweep = Math.sin(time * 0.55) * 0.5;
    ctx.save();
    ctx.globalAlpha = 0.32;
    ctx.fillStyle = "#ffe9a8";
    ctx.beginPath();
    ctx.moveTo(1193, 56);
    ctx.lineTo(1193 - 980, 56 + sweep * 420 - 90);
    ctx.lineTo(1193 - 980, 56 + sweep * 420 + 110);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // Small windows down the tower.
  for (const wy of [272, 404]) {
    ctx.fillStyle = state.lit ? "#ffca7a" : "#39415c";
    rr(ctx, 1180, wy, 26, 36, 10);
    ctx.fill();
    ctx.strokeStyle = "#2c3247";
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  // The iron-bound door.
  ctx.fillStyle = state.doorOpen ? "#17120e" : "#4a3421";
  rr(ctx, 1148, 356, 84, 114, 34);
  ctx.fill();
  ctx.strokeStyle = "#241a10";
  ctx.lineWidth = 5;
  ctx.stroke();
  if (!state.doorOpen) {
    ctx.strokeStyle = "#2e2e38";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(1152, 392);
    ctx.lineTo(1228, 392);
    ctx.moveTo(1152, 430);
    ctx.lineTo(1228, 430);
    ctx.stroke();
    blob(ctx, 1214, 414, 7, 7, "#c9a24d");
  } else {
    ctx.fillStyle = "rgba(255,190,90,0.35)";
    rr(ctx, 1156, 364, 68, 106, 28);
    ctx.fill();
  }
}

function mailbox(ctx, state) {
  ctx.fillStyle = "#5a4632";
  ctx.fillRect(148, 386, 12, 84);
  ctx.fillStyle = "#b33a3a";
  rr(ctx, 118, 318, 74, 76, 16);
  ctx.fill();
  ctx.fillStyle = "#8c2f35";
  rr(ctx, 118, 318, 74, 26, 13);
  ctx.fill();
  ctx.fillStyle = "#2c3247";
  ctx.fillRect(132, 356, 46, 7);
  if (!state.readLetter) {
    ctx.fillStyle = "#f3ead2";
    ctx.save();
    ctx.translate(155, 350);
    ctx.rotate(-0.12);
    ctx.fillRect(-19, -12, 38, 24);
    ctx.strokeStyle = "#b8a888";
    ctx.strokeRect(-19, -12, 38, 24);
    ctx.restore();
  }
  ctx.fillStyle = "#f3ead2";
  ctx.font = "bold 15px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("BRAM", 155, 384);
}

function boat(ctx, state, time) {
  const bob = Math.sin(time * 1.3) * 4;
  ctx.save();
  ctx.translate(0, bob);
  poly(ctx, [[340, 420], [576, 420], [538, 478], [382, 478]], "#7a4a2e");
  poly(ctx, [[340, 420], [576, 420], [566, 442], [352, 442]], "#96603c");
  ctx.fillStyle = "#5d3822";
  ctx.fillRect(448, 300, 9, 124);
  poly(ctx, [[457, 306], [457, 408], [540, 408]], "#e8dfc8");
  poly(ctx, [[448, 318], [448, 408], [384, 408]], "#d8cbae");
  ctx.fillStyle = "#b33a3a";
  poly(ctx, [[457, 300], [492, 308], [457, 318]], "#b33a3a");
  ctx.fillStyle = "#f3ead2";
  ctx.font = "italic 17px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("Merry Anne", 458, 464);
  if (!state.hasCrank && !state.crankFitted) {
    ctx.strokeStyle = "#3a3f4d";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(500, 428);
    ctx.lineTo(528, 428);
    ctx.lineTo(528, 406);
    ctx.stroke();
    blob(ctx, 528, 402, 8, 8, "#8a5a34");
  }
  ctx.restore();
  ctx.strokeStyle = "rgba(240,240,230,0.5)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(458, 486, 150, 12, 0, 0, Math.PI);
  ctx.stroke();
}

function barrel(ctx, state) {
  poly(ctx, [[654, 372], [728, 372], [720, 462], [662, 462]], "#6e4f30");
  ctx.fillStyle = "#86643e";
  ctx.beginPath();
  ctx.ellipse(691, 372, 37, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#333845";
  ctx.lineWidth = 6;
  for (const y of [392, 424, 452]) {
    ctx.beginPath();
    ctx.moveTo(656, y);
    ctx.lineTo(726, y);
    ctx.stroke();
  }
  ctx.fillStyle = "#c9a24d";
  ctx.fillRect(718, 398, 16, 10);
  if (state.hasOilcan && !state.hasFullCan && !state.oiled) {
    ctx.fillStyle = "#9aa3ad";
    rr(ctx, 736, 428, 30, 36, 5);
    ctx.fill();
    ctx.strokeStyle = "#5d646e";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(766, 436);
    ctx.lineTo(782, 422);
    ctx.stroke();
  }
}

function gull(ctx, state, time) {
  ctx.fillStyle = "#5a4632";
  ctx.fillRect(796, 330, 12, 140);
  const flap = Math.sin(time * 2.2) * 3;
  blob(ctx, 802, 306 + flap * 0.3, 40, 24, "#eef0ea");
  blob(ctx, 838, 288 + flap * 0.3, 17, 15, "#f7f8f2");
  poly(ctx, [[852, 288], [880, 294], [852, 300]], "#e8912d");
  blob(ctx, 842, 284, 3.4, 3.4, "#1c2030");
  ctx.strokeStyle = "#c7ccd2";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(778, 300);
  ctx.quadraticCurveTo(748, 282 - flap, 724, 296 - flap);
  ctx.stroke();
  ctx.strokeStyle = "#e8912d";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(796, 328);
  ctx.lineTo(796, 338);
  ctx.moveTo(810, 328);
  ctx.lineTo(810, 338);
  ctx.stroke();
  if (!state.hasShell && state.poolChecked) {
    blob(ctx, 862, 306, 10, 7, "#f2d8e2");
  }
}

function tidePool(ctx, time) {
  blob(ctx, 965, 492, 96, 30, "#31435e");
  blob(ctx, 965, 486, 84, 24, "#4a6a8c");
  ctx.strokeStyle = "rgba(230,240,250,0.55)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(965, 486, 26 + i * 22 + Math.sin(time * 2 + i) * 3, 7 + i * 5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  blob(ctx, 916, 500, 12, 8, "#c96f4a");
  blob(ctx, 1014, 502, 10, 7, "#8c5aa0");
  ctx.strokeStyle = "#3f7a52";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  for (const gx of [892, 1036, 1052]) {
    ctx.beginPath();
    ctx.moveTo(gx, 506);
    ctx.quadraticCurveTo(gx + 6, 482, gx + 14, 474);
    ctx.stroke();
  }
}

function cat(ctx, time) {
  blob(ctx, 1100, 470, 58, 16, "#6b7280");
  const breathe = Math.sin(time * 1.8) * 1.6;
  blob(ctx, 1096, 446 + breathe * 0.3, 40, 20 + breathe, "#3d4250");
  blob(ctx, 1064, 438, 17, 15, "#454b5c");
  poly(ctx, [[1052, 428], [1056, 410], [1066, 424]], "#454b5c");
  poly(ctx, [[1068, 424], [1078, 410], [1080, 428]], "#454b5c");
  ctx.strokeStyle = "#3d4250";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(1132, 452);
  ctx.quadraticCurveTo(1162, 440, 1156, 414 + Math.sin(time * 1.4) * 5);
  ctx.stroke();
  ctx.strokeStyle = "#23283c";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1056, 440);
  ctx.lineTo(1066, 440);
  ctx.stroke();
}

function harbourScene(ctx, state, time) {
  skyGradient(ctx, "#2b3350", "#6a5570", "#d98a5a");
  blob(ctx, 240, 120, 44, 44, "rgba(255,196,120,0.9)");
  blob(ctx, 240, 120, 70, 70, "rgba(255,170,90,0.25)");
  cloud(ctx, 300 + Math.sin(time * 0.05) * 18, 92, 1.15, "#3c3a58", 0.85);
  cloud(ctx, 760 + Math.cos(time * 0.04) * 22, 66, 1.4, "#33314e", 0.9);
  cloud(ctx, 1060, 150, 0.9, "#4a4060", 0.8);
  seaBand(ctx, 330, 150, "#2e4a66", "#cfe0ea", time, 3);
  // Distant fleet lights.
  for (let i = 0; i < 5; i++) {
    const fx = 90 + i * 150 + Math.sin(time * 0.7 + i * 2) * 6;
    const fy = 356 + (i % 3) * 16;
    blob(ctx, fx, fy, 3, 3, state.lit ? "#ffe2a0" : "#9fb4c4");
    poly(ctx, [[fx - 12, fy + 8], [fx + 12, fy + 8], [fx + 7, fy + 14], [fx - 7, fy + 14]], "#22344a");
  }
  // Cliff and path.
  poly(ctx, [[0, 470], [1280, 430], [1280, 560], [0, 560]], "#4c4a44");
  poly(ctx, [[0, 470], [1280, 430], [1280, 462], [0, 504]], "#5d5a4e");
  poly(ctx, [[120, 560], [420, 486], [980, 470], [1180, 560]], "#77694f");
  for (let i = 0; i < 26; i++) {
    const gx = (i * 173) % 1280;
    const gy = 486 + ((i * 61) % 60);
    ctx.strokeStyle = "#4a6a44";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx - 4, gy - 13);
    ctx.moveTo(gx + 5, gy);
    ctx.lineTo(gx + 9, gy - 11);
    ctx.stroke();
  }
  lighthouseTower(ctx, state, time);
  mailbox(ctx, state);
  boat(ctx, state, time);
  barrel(ctx, state);
  gull(ctx, state, time);
  tidePool(ctx, time);
  cat(ctx, time);
}

function lampRoomScene(ctx, state, time) {
  // Stone wall and floorboards.
  skyGradient(ctx, "#3a3448", "#4a4054", "#574a52");
  ctx.strokeStyle = "rgba(20,16,30,0.35)";
  ctx.lineWidth = 2;
  for (let y = 60; y < 470; y += 46) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  for (let row = 0; row < 10; row++) {
    for (let x = (row % 2) * 70; x < W; x += 140) {
      ctx.beginPath();
      ctx.moveTo(x, 60 + row * 46);
      ctx.lineTo(x, 106 + row * 46);
      ctx.stroke();
    }
  }
  poly(ctx, [[0, 470], [1280, 470], [1280, 560], [0, 560]], "#5d4630");
  ctx.strokeStyle = "rgba(30,20,12,0.5)";
  for (let x = 40; x < W; x += 92) {
    ctx.beginPath();
    ctx.moveTo(x, 470);
    ctx.lineTo(x - 26, 560);
    ctx.stroke();
  }
  // Storm window with the sea standing up outside.
  ctx.fillStyle = "#1d2c44";
  rr(ctx, 1006, 116, 150, 210, 10);
  ctx.fill();
  ctx.save();
  rr(ctx, 1006, 116, 150, 210, 10);
  ctx.clip();
  seaBand(ctx, 220, 120, "#27435f", "#d7e6ef", time, 5);
  cloud(ctx, 1080, 150, 0.55, "#141c2e", 0.95);
  ctx.strokeStyle = "rgba(200,220,240,0.5)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) {
    const rx = 1014 + ((i * 47 + time * 130) % 140);
    const ry = 120 + ((i * 71 + time * 210) % 200);
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 5, ry + 16);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = "#2c3247";
  ctx.lineWidth = 8;
  ctx.strokeRect(1006, 116, 150, 210);
  ctx.beginPath();
  ctx.moveTo(1081, 116);
  ctx.lineTo(1081, 326);
  ctx.moveTo(1006, 221);
  ctx.lineTo(1156, 221);
  ctx.stroke();
  // Stairs down, left.
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? "#4c3a28" : "#59432e";
    ctx.fillRect(28 + i * 4, 452 - i * 26, 118 - i * 8, 26);
  }
  ctx.strokeStyle = "#2e2118";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(150, 470);
  ctx.lineTo(96, 322);
  ctx.stroke();
  // Keeper's desk and logbook.
  ctx.fillStyle = "#5d4630";
  ctx.fillRect(168, 420, 150, 16);
  ctx.fillRect(180, 436, 14, 44);
  ctx.fillRect(292, 436, 14, 44);
  ctx.fillStyle = "#f3ead2";
  poly(ctx, [[196, 420], [240, 408], [240, 420]], "#f3ead2");
  poly(ctx, [[240, 408], [286, 420], [240, 420]], "#e7dbc0");
  ctx.strokeStyle = "#8a7a5c";
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(206, 414 + i * 3);
    ctx.lineTo(234, 410 + i * 3);
    ctx.moveTo(248, 410 + i * 3);
    ctx.lineTo(276, 414 + i * 3);
    ctx.stroke();
  }
  blob(ctx, 306, 404, 9, 12, "#c9a24d");
  // Winding wheel with its square socket.
  const wheelAngle = state.wound ? time * 0.25 : 0.4;
  ctx.save();
  ctx.translate(396, 392);
  ctx.rotate(wheelAngle);
  ctx.strokeStyle = "#333845";
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.arc(0, 0, 58, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 9;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 58, Math.sin(a) * 58);
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = "#23283c";
  ctx.fillRect(384, 380, 24, 24);
  ctx.fillStyle = "#454b5c";
  ctx.fillRect(388, 456, 16, 26);
  if (state.crankFitted) {
    ctx.strokeStyle = "#3a3f4d";
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(396, 392);
    ctx.lineTo(452, 392);
    ctx.lineTo(452, 356);
    ctx.stroke();
    blob(ctx, 452, 350, 11, 11, "#8a5a34");
  }
  // Day tank.
  poly(ctx, [[836, 356], [928, 356], [918, 462], [846, 462]], "#5d646e");
  ctx.fillStyle = "#79828c";
  ctx.beginPath();
  ctx.ellipse(882, 356, 46, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#333845";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(840, 396);
  ctx.lineTo(924, 396);
  ctx.moveTo(844, 434);
  ctx.lineTo(920, 434);
  ctx.stroke();
  ctx.strokeStyle = "#454b5c";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(882, 356);
  ctx.quadraticCurveTo(800, 300, 716, 320);
  ctx.stroke();
  // The great lamp: pedestal, lens, flame.
  poly(ctx, [[586, 470], [606, 392], [674, 392], [694, 470]], "#333845");
  ctx.fillStyle = "#454b5c";
  ctx.fillRect(576, 462, 128, 14);
  const lensGlow = state.lit ? 1 : state.oiled ? 0.3 : 0.12;
  const halo = ctx.createRadialGradient(640, 252, 10, 640, 252, 300);
  halo.addColorStop(0, `rgba(255,216,130,${0.75 * lensGlow})`);
  halo.addColorStop(1, "rgba(255,180,80,0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(640, 252, 300, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = state.lit ? "#ffe3a1" : "#8fa3b8";
  rr(ctx, 556, 150, 168, 206, 26);
  ctx.fill();
  ctx.save();
  rr(ctx, 556, 150, 168, 206, 26);
  ctx.clip();
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? "rgba(255,255,255,0.28)" : "rgba(70,90,120,0.25)";
    ctx.fillRect(556 + i * 28, 150, 15, 206);
  }
  if (state.lit) {
    const flicker = Math.sin(time * 11) * 4 + Math.sin(time * 23) * 2;
    blob(ctx, 640, 262, 30, 52 + flicker, "#ffb347");
    blob(ctx, 640, 278, 17, 34 + flicker, "#ffe9a8");
    blob(ctx, 640, 292, 8, 18, "#fff7dd");
  } else if (state.oiled) {
    blob(ctx, 640, 316, 26, 12, "#c98a3d");
  }
  ctx.restore();
  ctx.strokeStyle = "#23283c";
  ctx.lineWidth = 7;
  rr(ctx, 556, 150, 168, 206, 26);
  ctx.stroke();
  ctx.fillStyle = "#2c3247";
  ctx.fillRect(540, 356, 200, 18);
  poly(ctx, [[548, 150], [640, 96], [732, 150]], "#8c2f35");
  blob(ctx, 640, 92, 10, 10, "#c9a24d");
  if (state.lit) {
    ctx.save();
    ctx.globalAlpha = 0.2 + Math.sin(time * 0.8) * 0.05;
    ctx.fillStyle = "#ffe9a8";
    poly(ctx, [[724, 220], [1280, 130], [1280, 330], [724, 292]], "#ffe9a8");
    poly(ctx, [[556, 220], [0, 150], [0, 340], [556, 292]], "#ffe9a8");
    ctx.restore();
  }
}

export function drawWren(ctx, x, groundY, face, walkPhase, moving) {
  const bob = moving ? Math.abs(Math.sin(walkPhase)) * 5 : Math.sin(walkPhase * 0.4) * 1.2;
  const y = groundY - bob;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(face, 1);
  // Shadow.
  blob(ctx, 0, bob + 4, 30, 7, "rgba(10,10,20,0.35)");
  // Boots and legs.
  const swing = moving ? Math.sin(walkPhase) * 17 : 0;
  ctx.strokeStyle = "#33302e";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-6, -52);
  ctx.lineTo(-6 + swing, -6);
  ctx.moveTo(8, -52);
  ctx.lineTo(8 - swing, -6);
  ctx.stroke();
  blob(ctx, -4 + swing, -4, 11, 6, "#241d18");
  blob(ctx, 10 - swing, -4, 11, 6, "#241d18");
  // Oilskin coat.
  poly(ctx, [[-24, -118], [22, -118], [30, -44], [-30, -44]], "#d9a441");
  poly(ctx, [[-24, -118], [0, -118], [2, -44], [-30, -44]], "#c2902f");
  ctx.fillStyle = "#8c5a1e";
  ctx.fillRect(-27, -76, 56, 9);
  blob(ctx, 4, -71, 6, 5, "#c9a24d");
  for (const by of [-104, -92]) blob(ctx, 8, by, 3.4, 3.4, "#5d4630");
  // Arm, swinging against the stride.
  ctx.strokeStyle = "#c2902f";
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(14, -108);
  ctx.lineTo(24 - swing * 0.7, -62);
  ctx.stroke();
  blob(ctx, 25 - swing * 0.7, -58, 7, 7, "#e8b48c");
  // Scarf, blowing in the storm wind.
  const scarfWave = Math.sin(walkPhase * 1.7) * 6;
  poly(ctx, [[-8, -126], [-52, -112 + scarfWave], [-58, -94 + scarfWave], [-10, -108]], "#b33a3a");
  blob(ctx, 2, -120, 17, 11, "#c24444");
  // Head, hair, sou'wester hat.
  blob(ctx, 4, -142, 19, 21, "#eeb98f");
  poly(ctx, [[-15, -150], [-20, -116], [-6, -118], [-4, -146]], "#6e4a2e");
  blob(ctx, 13, -142, 3, 3.6, "#23283c");
  ctx.strokeStyle = "#a86a4a";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(12, -132, 6, 0.15 * Math.PI, 0.75 * Math.PI);
  ctx.stroke();
  blob(ctx, 16, -134, 5, 3.4, "rgba(230,130,110,0.55)");
  poly(ctx, [[-26, -156], [30, -156], [20, -168], [-16, -168]], "#d9a441");
  poly(ctx, [[-16, -166], [-12, -186], [16, -186], [20, -166]], "#e5b54e");
  ctx.restore();
}

export function drawItemIcon(ctx, id, cx, cy, s) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.lineCap = "round";
  if (id === "key") {
    ctx.strokeStyle = "#c9a24d";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(-14, 0, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-3, 0);
    ctx.lineTo(26, 0);
    ctx.moveTo(18, 0);
    ctx.lineTo(18, 11);
    ctx.moveTo(26, 0);
    ctx.lineTo(26, 14);
    ctx.stroke();
  } else if (id === "matches") {
    ctx.fillStyle = "#b33a3a";
    rr(ctx, -24, -15, 48, 30, 5);
    ctx.fill();
    ctx.fillStyle = "#f3ead2";
    ctx.fillRect(-24, -5, 48, 10);
    ctx.strokeStyle = "#e8c88a";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(8, -26);
    ctx.lineTo(20, -8);
    ctx.stroke();
    blob(ctx, 7, -28, 5, 6, "#7a3a2e");
  } else if (id === "letter") {
    ctx.fillStyle = "#f3ead2";
    rr(ctx, -26, -17, 52, 34, 3);
    ctx.fill();
    ctx.strokeStyle = "#b8a888";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-26, -17);
    ctx.lineTo(0, 4);
    ctx.lineTo(26, -17);
    ctx.stroke();
    blob(ctx, 0, 8, 6, 6, "#b33a3a");
  } else if (id === "crank") {
    ctx.strokeStyle = "#3a3f4d";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-24, 12);
    ctx.lineTo(6, 12);
    ctx.lineTo(6, -14);
    ctx.stroke();
    blob(ctx, 6, -20, 9, 9, "#8a5a34");
    ctx.fillStyle = "#23283c";
    ctx.fillRect(-30, 4, 14, 16);
  } else if (id === "oilcan" || id === "fullcan") {
    ctx.fillStyle = id === "fullcan" ? "#7d8894" : "#9aa3ad";
    rr(ctx, -17, -16, 34, 38, 6);
    ctx.fill();
    ctx.strokeStyle = "#5d646e";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(17, -8);
    ctx.lineTo(30, -24);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-20, 2, 9, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();
    if (id === "fullcan") blob(ctx, 31, -27, 4, 6, "#c98a3d");
  } else if (id === "shell") {
    blob(ctx, 0, 2, 24, 18, "#f2d8e2");
    ctx.strokeStyle = "#c99ab2";
    ctx.lineWidth = 3;
    for (const a of [-0.7, -0.35, 0, 0.35, 0.7]) {
      ctx.beginPath();
      ctx.moveTo(0, 16);
      ctx.lineTo(Math.sin(a) * 24, 2 - Math.cos(a) * 17);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawScene(ctx, state, time) {
  if (state.scene === "lamp") lampRoomScene(ctx, state, time);
  else harbourScene(ctx, state, time);
}
