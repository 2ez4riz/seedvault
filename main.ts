// SEEDVAULT entrypoint: stage the playable game plus its screenshots into
// the output folder, then ask the vendored make.fun library to describe
// that folder as dossier.json for the judge.
//
// Local run, exactly as the grader runs it:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function stageFolder(name: string): void {
  const from = join(root, name);
  if (!existsSync(from)) return;
  cpSync(from, join(destination, name), { recursive: true });
}

mkdirSync(destination, { recursive: true });
stageFolder('game');
stageFolder('screenshots');

// Intake caps for this competition: four screenshots, each at most
// 256 KiB; the game tree stays under 993 files and 48 MiB; dossier
// text is capped at 160 KiB.
const limits = {
  game_path_max_bytes: 1000,
  game_max_bytes: 48 * 1024 * 1024,
  game_max_files: 993,
  screenshots: { max_bytes: 256 * 1024, max: 4 },
  text_max_bytes: 160 * 1024,
};

try {
  const dossier = buildDossier(destination, limits);
  writeFileSync(join(destination, 'dossier.json'), dossier);
  console.log(`SEEDVAULT dossier ready in ${destination}`);
} catch (problem) {
  if (problem instanceof DossierError) {
    console.error(`SEEDVAULT dossier refused: ${problem.message}`);
    process.exitCode = 1;
  } else {
    throw problem;
  }
}
