// THE GUARDS ARE YOUR EYES — grader entrypoint.
// `node main.ts` copies game/ and screenshots/ into /output (or
// $MAKEFUN_OUTPUT_DIR) and writes dossier.json via vendor/makefun-game.ts.
// Deterministic: same repository in, same bytes out, every run.
// 48 vaults, 312 watchers, 144 relics, 9 tools — and the dark keeps the rest.
import { cpSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(out, { recursive: true });
for (const dir of ['game', 'screenshots']) {
  rmSync(join(out, dir), { recursive: true, force: true });
  cpSync(join(root, dir), join(out, dir), { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, 'dossier.json'), dossier);
// Report exactly what shipped, so a truncated copy can never pass silently.
for (const dir of ['game', 'screenshots']) {
  const files = readdirSync(join(out, dir));
  const bytes = files.reduce((n, f) => n + statSync(join(out, dir, f)).size, 0);
  console.log(`${dir}/: ${files.length} file(s), ${bytes} bytes`);
}
console.log(`dossier.json written: ${dossier.length} bytes -> ${join(out, 'dossier.json')}`);
console.log('48 vaults, 312 watchers, 144 relics, 9 tools — steal only what their cones reveal.');
