import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const REPO_ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTreeReadable(srcDir: string, dstDir: string): void {
  mkdirSync(dstDir, { recursive: true, mode: 0o755 });
  const entries = readdirSync(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const srcPath = join(srcDir, entry.name);
    const dstPath = join(dstDir, entry.name);
    if (entry.isDirectory()) {
      copyTreeReadable(srcPath, dstPath);
    } else if (entry.isFile()) {
      writeFileSync(dstPath, readFileSync(srcPath), { mode: 0o644 });
    }
  }
}

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  copyTreeReadable(join(REPO_ROOT, 'game'), join(OUT_DIR, 'game'));
  copyTreeReadable(join(REPO_ROOT, 'screenshots'), join(OUT_DIR, 'screenshots'));

  const dossier = buildDossier(OUT_DIR, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });

  writeFileSync(join(OUT_DIR, 'dossier.json'), dossier, { mode: 0o644 });
}

main();
