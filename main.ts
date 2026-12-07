import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const gameDir = join(rootDir, 'game');
const shotsDir = join(rootDir, 'screenshots');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate required game entrypoint
if (!existsSync(join(gameDir, 'index.html'))) {
  throw new Error('Missing required game/index.html');
}

// Validate 3-4 screenshots (png/jpg, <= 262144 bytes each)
if (!existsSync(shotsDir)) throw new Error('Missing screenshots/ directory');
const shots = readdirSync(shotsDir).filter((f) => /\.(png|jpe?g)$/i.test(f));
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`Expected 3-4 screenshots, found ${shots.length}`);
}
for (const file of shots) {
  const size = statSync(join(shotsDir, file)).size;
  if (size > 262144) throw new Error(`Screenshot ${file} exceeds 262144 bytes (${size})`);
}

// Copy game/ and screenshots/ to output directory
mkdirSync(outDir, { recursive: true });
cpSync(gameDir, join(outDir, 'game'), { recursive: true });
cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });

// Build and write dossier.json with platform caps
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(`Emberwick Light packaged to ${outDir}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`DossierError: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
