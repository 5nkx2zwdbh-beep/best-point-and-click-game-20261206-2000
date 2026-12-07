// Emberwick Light — engine: state, input, verbs, inventory, dialogue.
// Story data lives in story.js, painting in art.js, sound in audio.js.

import { drawScene, drawWren, drawItemIcon, W, H, SCENE_H } from "./art.js";
import { ITEMS, HOTSPOTS, LINES, objective } from "./story.js";
import { Sound } from "./audio.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const sound = new Sound();

const VERBS = [
  { id: "look", label: "Look" },
  { id: "take", label: "Take" },
  { id: "use", label: "Use" },
  { id: "talk", label: "Talk" },
];

const state = {
  scene: "harbour",
  started: false,
  verb: "look",
  selectedItem: null,
  inventory: ["key", "matches"],
  readLetter: false,
  hasCrank: false,
  hasOilcan: false,
  hasFullCan: false,
  hasShell: false,
  poolChecked: false,
  doorOpen: false,
  oiled: false,
  crankFitted: false,
  wound: false,
  lit: false,
  ended: false,
  wrenX: 330,
  wrenTarget: 330,
  face: 1,
  walkPhase: 0,
  pending: null,
  dialogue: [],
  hover: null,
  mouseX: 0,
  mouseY: 0,
  toast: "",
  toastUntil: 0,
};

function say(lines) {
  state.dialogue = Array.isArray(lines) ? [...lines] : [lines];
}

function toast(text) {
  state.toast = text;
  state.toastUntil = performance.now() + 2600;
}

function gain(item) {
  if (!state.inventory.includes(item)) state.inventory.push(item);
  sound.pickup();
  toast("Picked up: " + ITEMS[item].name);
}

function lose(item) {
  state.inventory = state.inventory.filter((i) => i !== item);
  if (state.selectedItem === item) state.selectedItem = null;
}

function walkTo(x, face, action) {
  state.wrenTarget = Math.max(70, Math.min(1210, x));
  state.pending = { face, action };
}

function hotspotAt(x, y) {
  if (y > SCENE_H) return null;
  const list = HOTSPOTS[state.scene] || [];
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

function interact(hotspot) {
  const verb = state.verb;
  const item = state.selectedItem;
  const id = hotspot.id;
  state.selectedItem = null;

  if (item) return useItemOn(item, id);
  if (verb === "talk") return talkTo(id);
  if (verb === "take") return takeFrom(id);
  if (verb === "use") return useHotspot(id);
  return lookAt(id);
}

function lookAt(id) {
  const lines = {
    mailbox: LINES.mailboxLook,
    boat: LINES.boatLook,
    barrel: LINES.barrelLook,
    gull: LINES.gullLook,
    pool: LINES.poolLook,
    cat: LINES.catLook,
    door: LINES.doorLook,
    lamp: LINES.lampLook,
    tank: LINES.tankLook,
    wheel: LINES.wheelLook,
    logbook: LINES.logLook,
    window: LINES.windowLook,
    stairs: LINES.stairsLook,
  };
  say(lines[id] || LINES.talkSelf);
}

function talkTo(id) {
  if (id === "gull") {
    sound.gull();
    if (state.poolChecked && !state.hasShell) {
      state.hasShell = true;
      gain("shell");
      say(LINES.gullShell);
    } else say(LINES.gullTalk);
    return;
  }
  if (id === "cat") {
    sound.purr();
    say(LINES.catTalk);
    return;
  }
  say(LINES.talkSelf);
}

function takeFrom(id) {
  if (id === "mailbox") {
    if (!state.readLetter) {
      state.readLetter = true;
      gain("letter");
      if (!state.hasOilcan && !state.hasFullCan && !state.oiled) {
        state.hasOilcan = true;
        gain("oilcan");
      }
      say([LINES.mailboxTake, "And the oil can is in the mailbox too. Bram thinks of everything."]);
    } else say(LINES.mailboxEmpty);
    return;
  }
  if (id === "boat") {
    if (!state.hasCrank && !state.crankFitted) {
      state.hasCrank = true;
      gain("crank");
      say(LINES.boatTake);
    } else say(LINES.boatEmpty);
    return;
  }
  if (id === "pool") {
    if (!state.poolChecked) {
      state.poolChecked = true;
      say(LINES.poolTake);
    } else if (!state.hasShell) say("Biscuit is guarding the shell. Talk to her, maybe she'll trade.");
    else say(LINES.poolLook);
    return;
  }
  if (id === "gull") return talkTo(id);
  say(LINES.nothingTake);
}

function useHotspot(id) {
  if (id === "door") {
    if (state.doorOpen) return enterTower();
    say(LINES.doorLocked);
    sound.denied();
    return;
  }
  if (id === "stairs") {
    state.scene = "harbour";
    state.wrenX = 1090;
    state.wrenTarget = 1090;
    state.face = -1;
    say("Down the hundred and twelve steps. My legs forgive me, barely.");
    return;
  }
  if (id === "wheel") {
    if (!state.crankFitted) {
      say(LINES.wheelNoCrank);
      sound.denied();
    } else if (!state.wound) {
      state.wound = true;
      sound.crankTurn();
      say(LINES.lampWind);
    } else say("The mechanism is wound and humming softly.");
    return;
  }
  if (id === "lamp") {
    if (state.lit) say("She's burning steady and bright. Look at her go.");
    else if (!state.oiled) { say(LINES.lampNoOil); sound.denied(); }
    else if (!state.crankFitted) { say(LINES.lampNoCrank); sound.denied(); }
    else if (!state.wound) { say(LINES.lampNotWound); sound.denied(); }
    else say("Everything is ready. A match, Wren. Use the matches on the lamp.");
    return;
  }
  if (id === "barrel") return fillCan();
  lookAt(id);
}

function fillCan() {
  if (state.hasFullCan) { say(LINES.barrelAgain); return; }
  if (!state.hasOilcan) { say(LINES.barrelNoCan); sound.denied(); return; }
  state.hasOilcan = false;
  state.hasFullCan = true;
  lose("oilcan");
  gain("fullcan");
  sound.pour();
  say(LINES.barrelFill);
}

function enterTower() {
  state.scene = "lamp";
  state.wrenX = 240;
  state.wrenTarget = 240;
  state.face = 1;
  say("The lamp room. Cold glass, old oil, and the whole storm outside.");
}

function useItemOn(item, id) {
  if (item === "key" && id === "door") {
    if (!state.doorOpen) {
      state.doorOpen = true;
      sound.unlock();
      say(LINES.doorOpen);
    }
    return enterTower();
  }
  if (item === "oilcan" && id === "barrel") return fillCan();
  if (item === "fullcan" && (id === "lamp" || id === "tank")) {
    state.hasFullCan = false;
    state.oiled = true;
    lose("fullcan");
    sound.pour();
    say(LINES.lampOil);
    return;
  }
  if (item === "crank" && (id === "wheel" || id === "lamp")) {
    state.hasCrank = false;
    state.crankFitted = true;
    lose("crank");
    sound.unlock();
    say(LINES.lampCrank);
    return;
  }
  if (item === "matches" && id === "lamp") {
    if (!state.oiled) { say(LINES.lampNoOil); sound.denied(); return; }
    if (!state.crankFitted) { say(LINES.lampNoCrank); sound.denied(); return; }
    if (!state.wound) { say(LINES.lampNotWound); sound.denied(); return; }
    state.lit = true;
    sound.matchStrike();
    setTimeout(() => sound.fanfare(), 650);
    say([LINES.lampLight, ...LINES.ending]);
    state.ended = true;
    return;
  }
  if (item === "shell" && id === "gull") {
    sound.gull();
    say("Biscuit inspects the shell, approves of my taste, and keeps her dignity.");
    return;
  }
  if (item === "letter") {
    say(ITEMS.letter.blurb);
    return;
  }
  sound.denied();
  say(LINES.wrongItem);
}

function verbRect(i) {
  return { x: 28 + i * 132, y: SCENE_H + 66, w: 120, h: 46 };
}

function itemRect(i) {
  return { x: 600 + i * 92, y: SCENE_H + 52, w: 80, h: 80 };
}

function drawPanel(time) {
  ctx.fillStyle = "#171d2e";
  ctx.fillRect(0, SCENE_H, W, H - SCENE_H);
  ctx.fillStyle = "#232b42";
  ctx.fillRect(0, SCENE_H, W, 4);
  // Objective line.
  ctx.fillStyle = "#c8b98a";
  ctx.font = "italic 19px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText(objective(state), 28, SCENE_H + 36);
  // Hover label.
  const hoverName = state.hover
    ? (state.selectedItem ? ITEMS[state.selectedItem].name + "  →  " : "") + state.hover.label
    : state.selectedItem
      ? ITEMS[state.selectedItem].name + " — choose where to use it"
      : "";
  if (hoverName) {
    ctx.fillStyle = "#f3ead2";
    ctx.font = "bold 21px Georgia, serif";
    ctx.textAlign = "right";
    ctx.fillText(hoverName, W - 28, SCENE_H + 36);
  }
  // Verb buttons.
  VERBS.forEach((verb, i) => {
    const r = verbRect(i);
    const active = state.verb === verb.id && !state.selectedItem;
    ctx.fillStyle = active ? "#b33a3a" : "#2a3350";
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 9);
    ctx.fill();
    ctx.strokeStyle = active ? "#e8a0a0" : "#46538a";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#f3ead2";
    ctx.font = "bold 21px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(verb.label, r.x + r.w / 2, r.y + 31);
  });
  // Inventory slots.
  ctx.fillStyle = "#8fa0c0";
  ctx.font = "15px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText("Satchel", 600, SCENE_H + 44);
  for (let i = 0; i < 7; i++) {
    const r = itemRect(i);
    ctx.fillStyle = "#202842";
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 10);
    ctx.fill();
    ctx.strokeStyle = "#39466e";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  state.inventory.forEach((item, i) => {
    const r = itemRect(i);
    if (state.selectedItem === item) {
      ctx.strokeStyle = "#ffd678";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(r.x - 2, r.y - 2, r.w + 4, r.h + 4, 11);
      ctx.stroke();
    }
    drawItemIcon(ctx, item, r.x + r.w / 2, r.y + 34, 0.92);
    ctx.fillStyle = "#d8deea";
    ctx.font = "13px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(ITEMS[item].name, r.x + r.w / 2, r.y + 70);
  });
  // Toast.
  if (state.toast && performance.now() < state.toastUntil) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, (state.toastUntil - performance.now()) / 500);
    ctx.fillStyle = "rgba(20,24,40,0.88)";
    const tw = ctx.measureText(state.toast).width + 90;
    ctx.beginPath();
    ctx.roundRect(W / 2 - tw / 2, 18, tw, 42, 21);
    ctx.fill();
    ctx.fillStyle = "#ffd678";
    ctx.font = "bold 19px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(state.toast, W / 2, 46);
    ctx.restore();
  }
}

function drawDialogue() {
  if (!state.dialogue.length) return;
  const text = state.dialogue[0];
  ctx.fillStyle = "rgba(16,20,34,0.92)";
  ctx.beginPath();
  ctx.roundRect(190, SCENE_H - 118, 900, 96, 14);
  ctx.fill();
  ctx.strokeStyle = "#c8b98a";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#ffd678";
  ctx.font = "bold 16px Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText("WREN", 222, SCENE_H - 88);
  ctx.fillStyle = "#f3ead2";
  ctx.font = "22px Georgia, serif";
  wrapText(text, 222, SCENE_H - 58, 836, 27);
  ctx.fillStyle = "#8fa0c0";
  ctx.font = "italic 14px Georgia, serif";
  ctx.textAlign = "right";
  ctx.fillText(state.dialogue.length > 1 ? "click or space ▸" : "click or space to close", 1060, SCENE_H - 34);
}

function wrapText(text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let yy = y;
  for (const word of words) {
    const test = line ? line + " " + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineHeight;
    } else line = test;
  }
  if (line) ctx.fillText(line, x, yy);
}

function drawCover(time) {
  drawScene(ctx, state, time);
  drawWren(ctx, 430, 512, 1, time * 2, false);
  ctx.fillStyle = "rgba(10,14,26,0.45)";
  ctx.fillRect(0, 0, W, SCENE_H);
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffd678";
  ctx.font = "bold 84px Georgia, serif";
  ctx.fillText("Emberwick Light", W / 2, 190);
  ctx.fillStyle = "#f3ead2";
  ctx.font = "italic 27px Georgia, serif";
  ctx.fillText("A point-and-click tale of one storm, one lamp, and one brave apprentice", W / 2, 238);
  const pulse = 0.72 + Math.sin(time * 3) * 0.28;
  ctx.save();
  ctx.globalAlpha = pulse;
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 30px Georgia, serif";
  ctx.fillText("Click to begin", W / 2, 420);
  ctx.restore();
  ctx.fillStyle = "#c8d2e4";
  ctx.font = "18px Georgia, serif";
  ctx.fillText("Look · Take · Use · Talk — click the ground to walk, M for sound", W / 2, 466);
}

function frame(now) {
  const time = now / 1000;
  // Walking.
  const dx = state.wrenTarget - state.wrenX;
  const moving = Math.abs(dx) > 4;
  if (moving) {
    const step = Math.sign(dx) * Math.min(Math.abs(dx), 3.6);
    state.wrenX += step;
    state.face = dx > 0 ? 1 : -1;
    state.walkPhase += 0.24;
    if (Math.floor(state.walkPhase / Math.PI) !== Math.floor((state.walkPhase - 0.24) / Math.PI)) sound.step();
  } else if (state.pending) {
    state.face = state.pending.face;
    const action = state.pending.action;
    state.pending = null;
    if (action) action();
  } else {
    state.walkPhase += 0.016;
  }

  ctx.clearRect(0, 0, W, H);
  if (!state.started) {
    drawCover(time);
  } else {
    drawScene(ctx, state, time);
    const groundY = state.scene === "lamp" ? 522 : 516;
    drawWren(ctx, state.wrenX, groundY, state.face, state.walkPhase, moving);
    if (state.hover && !state.dialogue.length) {
      ctx.strokeStyle = "rgba(255,214,120,0.75)";
      ctx.lineWidth = 2.5;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.roundRect(state.hover.x, state.hover.y, state.hover.w, state.hover.h, 10);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    drawDialogue();
  }
  drawPanel(time);
  requestAnimationFrame(frame);
}

function canvasPos(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

canvas.addEventListener("mousemove", (event) => {
  const pos = canvasPos(event);
  state.mouseX = pos.x;
  state.mouseY = pos.y;
  state.hover = state.started ? hotspotAt(pos.x, pos.y) : null;
});

canvas.addEventListener("click", (event) => {
  sound.wake();
  const pos = canvasPos(event);
  if (!state.started) {
    state.started = true;
    sound.click();
    say(LINES.intro);
    return;
  }
  if (state.dialogue.length) {
    state.dialogue.shift();
    sound.click();
    return;
  }
  // Verb buttons.
  for (let i = 0; i < VERBS.length; i++) {
    const r = verbRect(i);
    if (pos.x >= r.x && pos.x <= r.x + r.w && pos.y >= r.y && pos.y <= r.y + r.h) {
      state.verb = VERBS[i].id;
      state.selectedItem = null;
      sound.click();
      return;
    }
  }
  // Inventory.
  for (let i = 0; i < state.inventory.length; i++) {
    const r = itemRect(i);
    if (pos.x >= r.x && pos.x <= r.x + r.w && pos.y >= r.y && pos.y <= r.y + r.h) {
      const item = state.inventory[i];
      if (state.selectedItem === item) {
        say(ITEMS[item].blurb);
        state.selectedItem = null;
      } else {
        state.selectedItem = item;
        sound.click();
      }
      return;
    }
  }
  if (pos.y > SCENE_H) return;
  const hotspot = hotspotAt(pos.x, pos.y);
  if (hotspot) {
    walkTo(hotspot.walkX, hotspot.face, () => interact(hotspot));
  } else {
    state.selectedItem = null;
    walkTo(pos.x, pos.x >= state.wrenX ? 1 : -1, null);
  }
});

window.addEventListener("keydown", (event) => {
  if (event.code === "Space") {
    event.preventDefault();
    sound.wake();
    if (!state.started) {
      state.started = true;
      say(LINES.intro);
    } else if (state.dialogue.length) state.dialogue.shift();
  }
  if (event.key === "m" || event.key === "M") {
    sound.wake();
    toast(sound.toggleMute() ? "Sound off" : "Sound on");
  }
  if (event.key === "r" || event.key === "R") window.location.reload();
});

// Screenshot staging: ?shot=cover|harbour|lamp|ending poses the game.
const shot = new URLSearchParams(window.location.search).get("shot");
if (shot === "harbour") {
  state.started = true;
  state.readLetter = true;
  state.inventory = ["key", "matches", "letter", "oilcan"];
  state.wrenX = 560;
  state.wrenTarget = 560;
  say("Storm's coming in fast. Oil first, crank second, flame last.");
} else if (shot === "lamp") {
  state.started = true;
  state.scene = "lamp";
  state.readLetter = true;
  state.doorOpen = true;
  state.oiled = true;
  state.crankFitted = true;
  state.inventory = ["key", "matches", "letter"];
  state.wrenX = 470;
  state.wrenTarget = 470;
  say("Oil in, crank fitted. Now wind her up, Wren.");
} else if (shot === "ending") {
  state.started = true;
  state.scene = "lamp";
  state.readLetter = true;
  state.doorOpen = true;
  state.oiled = true;
  state.crankFitted = true;
  state.wound = true;
  state.lit = true;
  state.ended = true;
  state.inventory = ["key", "matches", "letter", "shell"];
  state.wrenX = 470;
  state.wrenTarget = 470;
  say(LINES.ending[1]);
}

requestAnimationFrame(frame);
