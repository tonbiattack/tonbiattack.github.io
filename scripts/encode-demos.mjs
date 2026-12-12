/**
 * Compress each `.demos-raw/<slug>.webm` into the MP4 and poster the site
 * serves. Needs FFmpeg (and ffprobe) on PATH.
 *
 *   pnpm demos:encode
 *
 * Output: client/public/demos/<slug>.mp4 and <slug>.jpg. Clips are trimmed to
 * the first 16 seconds, scaled to 960 px wide, re-encoded at 24 fps, and the
 * poster is taken from the middle of the clip. The 1–3 MB budget is reported
 * per file; anything above 3 MB is flagged for trimming or a lower quality.
 */

import { spawnSync } from "node:child_process";
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = path.resolve(import.meta.dirname, "..");
const rawDir = path.join(root, ".demos-raw");
const outDir = path.join(root, "client", "public", "demos");
const MAX_SECONDS = 16;
const MAX_BYTES = 3 * 1024 * 1024;

function run(bin, args) {
  const result = spawnSync(bin, args, { encoding: "utf8" });
  if (result.error) throw new Error(`${bin} not found: ${result.error.message}`);
  if (result.status !== 0) throw new Error(`${bin} failed:\n${result.stderr}`);
  return result.stdout;
}

function duration(file) {
  const out = run("ffprobe", [
    "-v",
    "error",
    "-show_entries",
    "format=duration",
    "-of",
    "default=noprint_wrappers=1:nokey=1",
    file,
  ]);
  return Number.parseFloat(out.trim());
}

await mkdir(outDir, { recursive: true });
const files = (await readdir(rawDir)).filter((file) => file.endsWith(".webm"));
if (files.length === 0) {
  console.error("no recordings in .demos-raw; run `pnpm demos:capture` first");
  process.exit(1);
}

for (const file of files) {
  const slug = path.basename(file, ".webm");
  const source = path.join(rawDir, file);
  const seconds = duration(source);
  const length = Math.min(MAX_SECONDS, Math.max(8, seconds - 0.4));
  const mp4 = path.join(outDir, `${slug}.mp4`);
  const poster = path.join(outDir, `${slug}.jpg`);

  run("ffmpeg", [
    "-y",
    "-ss",
    "0.4",
    "-t",
    String(length),
    "-i",
    source,
    "-an",
    "-vf",
    "scale=960:600:force_original_aspect_ratio=increase,crop=960:600,fps=24",
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    "26",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    mp4,
  ]);

  run("ffmpeg", [
    "-y",
    "-ss",
    String(Math.min(length * 0.62 + 0.4, seconds - 0.2)),
    "-i",
    source,
    "-frames:v",
    "1",
    "-vf",
    "scale=960:600:force_original_aspect_ratio=increase,crop=960:600",
    "-q:v",
    "4",
    poster,
  ]);

  const size = (await stat(mp4)).size;
  const label = `${(size / 1024 / 1024).toFixed(2)} MB`;
  const note = size > MAX_BYTES ? "  ← over 3 MB, trim or lower crf" : "";
  console.log(`${slug}: ${length.toFixed(1)}s, ${label}${note}`);
}
