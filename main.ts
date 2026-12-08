// Sunset Strikers — main.ts
//
// The entry point the make.fun grader runs: `node /bot/main.ts` on Node 22,
// no network, the repository read-only at /bot, an empty writable output
// directory in MAKEFUN_OUTPUT_DIR. It must exit 0 within 10 s and be
// deterministic: two runs produce byte-identical output.
//
// What it hands in, in order:
//   1. Copies game/ (the playable game: a single self-contained
//      game/index.html, no external requests) and screenshots/ (4 real
//      1280x720 renders of the game) from beside this file into the output.
//   2. Copies README.md and LICENSE too, so the output is self-describing.
//   3. Writes output/dossier.json with buildDossier from the vendored
//      make.fun library (vendor/makefun-game.ts, the kit's copy, unchanged).
//      The dossier is what the judge reads: the screenshots plus an outline
//      of the game's source.
//   4. Makes every output file 0644 and every directory 0755.
//
// No timestamps, no randomness, no network, no environment secrets, no eval
// and no dynamic import. Nothing is read from outside this repository.

import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from "./vendor/makefun-game.ts";

// The repository root is the directory holding this file.
const repoRoot: string = dirname(fileURLToPath(import.meta.url));
// The grader sets MAKEFUN_OUTPUT_DIR to /output; locally it stands in for
// /output when you run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The scorer's caps for this bounty, as the kit's starter uses them: at most
// 4 screenshots of at most 256 KiB each, at most 993 files totalling at most
// 48 MiB under game/, every game path at most 1000 bytes, and the dossier
// text capped at 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function makeDir0755(dir: string): void {
  mkdirSync(dir, { recursive: true });
  chmodSync(dir, 0o755);
}

function copyFile0644(from: string, to: string): void {
  copyFileSync(from, to);
  chmodSync(to, 0o644);
}

function copyTree(from: string, to: string): void {
  // Deterministic copy: entries in sorted order, directories 0755, files 0644.
  makeDir0755(to);
  for (const name of readdirSync(from).sort()) {
    const src: string = join(from, name);
    const dst: string = join(to, name);
    if (statSync(src).isDirectory()) copyTree(src, dst);
    else copyFile0644(src, dst);
  }
}

function main(): void {
  // Do NOT chmod the output directory itself: the grader mounts it owned by
  // root, and chmod on it fails with EPERM (exit 1). Only create it if it
  // does not exist; the subdirectories we make inside it get 0755 below.
  mkdirSync(outputDir, { recursive: true });

  // The playable game, as static files.
  copyTree(join(repoRoot, "game"), join(outputDir, "game"));

  // The screenshots, even if the folder were empty (the directory must exist).
  const shots: string = join(repoRoot, "screenshots");
  if (existsSync(shots)) copyTree(shots, join(outputDir, "screenshots"));
  else makeDir0755(join(outputDir, "screenshots"));

  // The readme and licence, so the output explains itself.
  for (const name of ["README.md", "LICENSE"]) {
    const src: string = join(repoRoot, name);
    if (existsSync(src)) copyFile0644(src, join(outputDir, name));
  }

  // The dossier the judge reads. buildDossier refuses (throws DossierError)
  // when a cap is broken; print its reason and exit 1 so a bad entry is
  // never handed in silently.
  let dossier: string;
  try {
    dossier = buildDossier(outputDir, caps);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`main.ts: no dossier.json written: ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
  const dossierPath: string = join(outputDir, "dossier.json");
  writeFileSync(dossierPath, dossier, "utf8");
  chmodSync(dossierPath, 0o644);

  console.log(`Sunset Strikers: wrote ${outputDir}`);
}

main();
