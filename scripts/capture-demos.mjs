/**
 * Record one clip per scenario in `scripts/demo-scenarios.mjs`.
 *
 *   pnpm demos:capture            # every scenario
 *   pnpm demos:capture --only=ui-rush
 *
 * The browser writes a WebM next to `.demos-raw/`; `pnpm demos:encode` turns it
 * into the MP4 and poster that ship with the site. A Chromium build is needed:
 * set `DEMO_CHROME` to its executable, or install one with
 * `npx playwright@1.55 install chromium`.
 */

import { mkdir, readdir, rename } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { chromium } from "playwright-core";
import { scenarios } from "./demo-scenarios.mjs";

const root = path.resolve(import.meta.dirname, "..");
const rawDir = path.join(root, ".demos-raw");
const base = "https://tonbiattack.github.io";

function arg(name, fallback) {
  const hit = process.argv.find((value) => value.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
}

async function findChromium() {
  if (process.env.DEMO_CHROME) return process.env.DEMO_CHROME;
  const cache = path.join(process.env.LOCALAPPDATA ?? "", "ms-playwright");
  try {
    for (const entry of await readdir(cache)) {
      if (!entry.startsWith("chromium-")) continue;
      for (const exe of [
        "chrome-win64/chrome.exe",
        "chrome-win/chrome.exe",
        "chrome-linux/chrome",
      ]) {
        const candidate = path.join(cache, entry, exe);
        try {
          await readdir(path.dirname(candidate));
          return candidate;
        } catch {
          // keep looking
        }
      }
    }
  } catch {
    // no cache directory
  }
  return undefined;
}

async function record(scenario, executablePath) {
  const dir = path.join(rawDir, scenario.slug);
  await mkdir(dir, { recursive: true });
  const browser = await chromium.launch({ executablePath });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 880 },
    recordVideo: { dir, size: { width: 1280, height: 880 } },
    deviceScaleFactor: 1,
    locale: "ja-JP",
  });
  const page = await context.newPage();
  const url = `${arg("base", base)}/${scenario.slug}/`;
  await page.goto(url, { waitUntil: "load", timeout: 45000 });
  await page.waitForTimeout(1200);
  await scenario.run(page);
  const video = page.video();
  await context.close();
  await browser.close();
  if (!video) throw new Error(`no recording for ${scenario.slug}`);
  const source = await video.path();
  const target = path.join(rawDir, `${scenario.slug}.webm`);
  await rename(source, target);
  return target;
}

const only = arg("only");
const list = only ? scenarios.filter((scenario) => scenario.slug === only) : scenarios;
if (list.length === 0) {
  console.error(`unknown scenario: ${only}`);
  process.exit(1);
}

const executablePath = await findChromium();
if (!executablePath) {
  console.error(
    "Chromium not found. Set DEMO_CHROME to a Chrome/Chromium executable, or run `npx playwright@1.55 install chromium`.",
  );
  process.exit(1);
}

for (const scenario of list) {
  process.stdout.write(`recording ${scenario.slug} ... `);
  const file = await record(scenario, executablePath);
  console.log(path.relative(root, file));
}
