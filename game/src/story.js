// Emberwick Light — story data: items, hotspots, dialogue, objectives.
// The engine in main.js reads this table; art.js paints what it names.

export const ITEMS = {
  key:     { name: "Brass key",   blurb: "Heavy, warm from my pocket. It fits the tower door." },
  matches: { name: "Matches",     blurb: "A tin of storm matches. Three left, maybe four." },
  letter:  { name: "Keeper's letter", blurb: "Uncle Bram's hand: 'Oil first, crank second, flame last.'" },
  crank:   { name: "Iron crank",  blurb: "The lamp's winding crank. Someone left it on the boat." },
  oilcan:  { name: "Oil can",     blurb: "Empty, and it smells of paraffin and old summers." },
  fullcan: { name: "Full oil can", blurb: "Full to the brim. Careful on the stairs, Wren." },
  shell:   { name: "Moon shell",  blurb: "It hums faintly, like the sea remembering itself." },
};

// Hotspot rectangles live in scene space: 1280 x 560, origin top-left.
// walkX is where Wren stands to use the hotspot; face is -1 (left) or 1 (right).
export const HOTSPOTS = {
  harbour: [
    { id: "mailbox", label: "Mailbox",        x: 118, y: 300, w: 74,  h: 118, walkX: 230, face: -1 },
    { id: "boat",    label: "Fishing boat",   x: 330, y: 330, w: 250, h: 130, walkX: 470, face: 1 },
    { id: "barrel",  label: "Oil barrel",     x: 648, y: 356, w: 86,  h: 104, walkX: 640, face: 1 },
    { id: "gull",    label: "Herring gull",   x: 760, y: 268, w: 90,  h: 66,  walkX: 742, face: 1 },
    { id: "pool",    label: "Tide pool",      x: 880, y: 452, w: 170, h: 62,  walkX: 950, face: 1 },
    { id: "cat",     label: "Harbour cat",    x: 1058, y: 414, w: 84, h: 58,  walkX: 1040, face: 1 },
    { id: "door",    label: "Tower door",     x: 1136, y: 238, w: 108, h: 222, walkX: 1118, face: 1 },
  ],
  lamp: [
    { id: "lamp",    label: "Great lamp",     x: 520, y: 96,  w: 240, h: 300, walkX: 500, face: 1 },
    { id: "tank",    label: "Oil tank",       x: 820, y: 330, w: 120, h: 130, walkX: 800, face: 1 },
    { id: "wheel",   label: "Winding wheel",  x: 330, y: 320, w: 130, h: 140, walkX: 470, face: -1 },
    { id: "logbook", label: "Keeper's log",   x: 150, y: 356, w: 130, h: 92,  walkX: 300, face: -1 },
    { id: "window",  label: "Storm window",   x: 990, y: 110, w: 180, h: 220, walkX: 960, face: 1 },
    { id: "stairs",  label: "Stairs down",    x: 40,  y: 380, w: 110, h: 180, walkX: 170, face: -1 },
  ],
};

export const LINES = {
  intro: [
    "Storm's coming in fast, and Uncle Bram is still out with the fleet.",
    "If Emberwick Light stays dark tonight, the boats will find the rocks.",
    "Right, Wren. Oil first, crank second, flame last. Like he taught me.",
  ],
  mailboxLook: "Our mailbox, painted red every spring whether it needs it or not.",
  mailboxTake: "A letter from Uncle Bram! 'Oil first, crank second, flame last. Mind the gull, she steals shiny things.'",
  mailboxEmpty: "Nothing else in there but a spider with strong opinions.",
  boatLook: "The Merry Anne. Bram rows her out to the fleet when the engine sulks.",
  boatTake: "The lamp's iron crank, left in the bilge again. Got it.",
  boatEmpty: "Nets, a bucket, and three very judgmental crabs.",
  barrelLook: "The paraffin barrel. Bram taps it like a drum when he's thinking.",
  barrelNoCan: "I need something to carry the oil in. Bare hands won't do.",
  barrelFill: "Filled the can to the brim. Mind the stairs, Wren.",
  barrelAgain: "The can is already full. Any more and I'll wear it.",
  gullLook: "That's Biscuit. She has stolen two spoons and one wedding ring.",
  gullTalk: "'Biscuit. The ring.' She pretends not to hear me. Classic Biscuit.",
  gullShell: "Biscuit drops the moon shell and looks extremely innocent. Mine now.",
  poolLook: "A tide pool, holding a small piece of sky hostage.",
  poolTake: "Something pale in the pool... a moon shell. Wait, Biscuit has it.",
  catLook: "Mackerel the harbour cat, asleep on the warmest stone in Emberwick.",
  catTalk: "'Storm coming, Mackerel.' One ear twitches. He knows. He always knows.",
  doorLook: "The tower door. Iron-bound oak, older than the village, twice as stubborn.",
  doorLocked: "Locked. Good thing Bram trusts me with the brass key.",
  doorOpen: "The key turns with a sound like a secret being kept. Up we go.",
  lampLook: "The great lamp. Cold, dark, and waiting for me to be brave.",
  lampOil: "Oil in, slow and steady, the way Bram showed me.",
  lampCrank: "Crank seated on the winding wheel. It fits like it missed the place.",
  lampWind: "Wind, wind, wind... the clockwork heart of the light is beating.",
  lampLight: "One match. Breathe out, Wren. There — there she goes!",
  lampNoOil: "The wick is dry. Lighting it now would just smoke and sulk.",
  lampNoCrank: "No crank, no turning lens. The light has to sweep, not stare.",
  lampNotWound: "Oil and crank are ready, but the mechanism needs winding first.",
  tankLook: "The day tank. Empty — Bram meant to fill it before the fleet sailed.",
  wheelLook: "The winding wheel drives the lens around, slow as a turning tide.",
  wheelNoCrank: "The wheel has a square socket and nothing to turn it with.",
  logLook: "'Wind rising. Fleet out. Wren has the light if I am late.' He trusts me.",
  windowLook: "The sea is standing up out there. Come on, Wren. Nearly there.",
  stairsLook: "One hundred and twelve steps. My legs have filed a complaint.",
  wrongItem: "That doesn't belong there. Think, Wren.",
  nothingTake: "There's nothing to take there.",
  talkSelf: "Talking to myself again. Bram says that's how keepers are made.",
  ending: [
    "Emberwick Light turns over the water, slow and sure.",
    "Out in the storm, small lights answer — the fleet, turning for home.",
    "'Oil first, crank second, flame last.' We did it, Uncle Bram.",
  ],
};

export function objective(state) {
  if (state.lit) return "The light is turning. The fleet is coming home.";
  if (!state.readLetter) return "Check the mailbox — Bram always leaves a note.";
  if (!state.hasCrank && !state.crankFitted) return "Find the lamp's iron crank.";
  if (!state.hasFullCan && !state.oiled) return "Fill the oil can from the barrel.";
  if (!state.doorOpen) return "Unlock the tower door with the brass key.";
  if (!state.oiled) return "Pour the oil into the great lamp.";
  if (!state.crankFitted) return "Fit the crank to the winding wheel.";
  if (!state.wound) return "Wind the mechanism.";
  return "Light the lamp with a storm match.";
}
