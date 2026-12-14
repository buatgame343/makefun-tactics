// ARSIP LANGIT — Every Tile Fights Back (make.fun turn-based tactics entry).
// Writes the dossier for game/ + screenshots/ using the vendored make.fun kit.
import { existsSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const dossier = buildDossier(here, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(here, 'dossier.json'), dossier);
if (existsSync('/output')) writeFileSync('/output/dossier.json', dossier);
console.log(`dossier.json written: ${dossier.length} bytes`);
