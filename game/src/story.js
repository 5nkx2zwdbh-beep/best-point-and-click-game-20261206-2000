export const ITEMS = {
  key: { name: 'Brass key' },
  matches: { name: 'Matches' },
  letter: { name: 'Letter' },
  crank: { name: 'Crank handle' },
  oilcan: { name: 'Oil can' },
  shell: { name: 'Spiral shell' }
};

export const HOTSPOTS = {
  harbour: [
    { id: 'window', label: 'Cottage window', x: 150, y: 430, w: 90, h: 90, standX: 210, standY: 615 },
    { id: 'drum', label: 'Oil drum', x: 415, y: 505, w: 80, h: 105, standX: 455, standY: 630 },
    { id: 'oilcanSpot', label: 'Oil can', x: 480, y: 560, w: 45, h: 55, standX: 500, standY: 630 },
    { id: 'mailbox', label: 'Mailbox', x: 505, y: 490, w: 70, h: 90, standX: 540, standY: 615 },
    { id: 'door', label: 'Lighthouse door', x: 775, y: 500, w: 90, h: 120, standX: 820, standY: 640 },
    { id: 'gull', label: 'Harbour gull', x: 915, y: 500, w: 60, h: 80, standX: 900, standY: 635 },
    { id: 'boat', label: 'Rowboat', x: 965, y: 575, w: 260, h: 95, standX: 960, standY: 655 },
    { id: 'pool', label: 'Tide pool', x: 80, y: 625, w: 260, h: 70, standX: 240, standY: 675 }
  ],
  lamp: [
    { id: 'window', label: 'Storm window', x: 90, y: 120, w: 180, h: 260, standX: 240, standY: 600 },
    { id: 'logbook', label: 'Keeper logbook', x: 240, y: 460, w: 130, h: 110, standX: 330, standY: 610 },
    { id: 'lamp', label: 'Fresnel lens', x: 520, y: 180, w: 240, h: 300, standX: 640, standY: 590 },
    { id: 'socket', label: 'Crank socket', x: 760, y: 380, w: 90, h: 110, standX: 790, standY: 595 },
    { id: 'cat', label: 'Marmalade cat', x: 915, y: 545, w: 140, h: 90, standX: 890, standY: 620 },
    { id: 'hatch', label: 'Stairs down', x: 1080, y: 520, w: 130, h: 130, standX: 1060, standY: 625 }
  ]
};

export function objective(state) {
  const f = state.flags;
  if (f.lampLit) return 'Emberwick Light shines! Enjoy the quiet before the storm.';
  if (!f.letterRead) return 'Check the mailbox by the cottage for Uncle Bram’s note.';
  if (!f.doorOpen) return 'Unlock the lighthouse door and gather supplies from the harbour.';
  if (state.scene === 'harbour') return 'Head up into the lighthouse lamp room.';
  if (!f.lampOiled) return 'Fill the lamp reservoir with oil from the harbour drum.';
  if (!f.lampCranked) return 'Fit the spare crank into the socket and wind the lens.';
  return 'Strike a match and light the Fresnel lamp!';
}

export const LINES = {
  intro: [
    'The wind is rising off Emberwick Point, and the lighthouse is still dark.',
    'Uncle Bram never leaves the lamp unlit—I’d better check the mailbox and see what’s going on.'
  ],
  mailboxBefore: 'A soggy envelope from Uncle Bram: "Oil delivery delayed. Spare crank in the rowboat. Light the lamp before the storm hits!"',
  mailboxAfter: 'Just an empty tin box now, humming in the sea breeze.',
  boatBefore: 'Tucked under the floorboards is a heavy brass crank handle. Uncle Bram’s backup plan!',
  boatAfter: 'The old rowboat bobs gently, smelling of tar and salt.',
  gull: 'The gull eyes me with the mild disdain of a lifelong harbour resident.',
  pool: 'Clear cold water, anemones, and something pearly glinting at the bottom.',
  poolShell: 'I fished out a spiral shell. Not strictly lighthouse equipment, but it’s too pretty to leave.',
  window: 'Warmth and kettle steam inside, though nobody’s home right now.',
  drumNoCan: 'A heavy reserve oil drum. I’ll need something to carry the oil in.',
  drumFill: 'I fill the oil can to the brim. Thick, golden lamp oil—ready for the lens.',
  drumAfter: 'Plenty left in the drum, and my oil can is already full.',
  oilcanTake: 'An empty tin oil can by the shed. Still has a good spout.',
  doorLocked: 'The brass padlock won’t budge without Uncle Bram’s key.',
  doorOpen: 'The brass key turns with a satisfying clunk. Up the spiral stairs we go!',
  lampLook: 'The great Fresnel lens waits in the dark—dry, still, and unlit.',
  lampOil: 'I pour the lamp oil into the brass reservoir. That’s the fuel sorted.',
  lampCrank: 'The crank slides home and the clockwork whirs. Now it just needs a spark.',
  lampMatchEarly: 'No point striking a match before the lamp has oil and the lens is wound.',
  lampLit: [
    'The wick catches with a warm golden roar, and the Fresnel lens sweeps light across the black water.',
    'Let the storm come—Emberwick Light is awake.'
  ],
  logbook: 'Uncle Bram’s neat handwriting: "Wick trimmed. Storm rolling in from the east."',
  cat: 'Barnaby the cat blinks slowly from his cushion, entirely unbothered by the gale.',
  lampWindow: 'Whitecaps are building out past the breakwater. Good thing I got here in time.',
  hatch: 'The spiral stairs lead back down to the harbour.',
  genericLook: 'Nothing out of the ordinary, just salt air and weathered timber.',
  genericTake: 'I don’t think I need to haul that around with me.',
  genericUse: 'Hmm, that doesn’t seem to do anything.',
  genericTalk: 'I’m not sure it’s much for conversation.',
  wrongItem: 'That doesn’t quite fit here.'
};
