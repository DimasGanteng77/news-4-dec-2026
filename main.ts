// The World in One Day — Friday 4 December 2026.
// A make.fun news-image entry: the program ships the finished 1024x1024
// newspaper image (entry.png, drawn from the bundled entry.html) and writes
// it to the grader's output directory. No network, no randomness, no
// environment reads: the same input file always produces the same bytes.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

if (!existsSync(source)) fail(`entry.png is missing next to main.ts (${source})`);

const bytes = readFileSync(source);
if (bytes.length > MAX_BYTES) {
  fail(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} byte cap`);
}

// A PNG starts with its 8-byte signature, then the IHDR chunk holding the
// width and height as big-endian 32-bit values at fixed offsets.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = PNG_SIGNATURE.every((value, i) => bytes[i] === value);
if (!isPng) fail('entry.png is not a PNG file (bad signature)');
if (bytes.length < 24 || bytes.toString('ascii', 12, 16) !== 'IHDR') {
  fail('entry.png has no readable IHDR chunk');
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > MAX_SIDE || height > MAX_SIDE || width < 1 || height < 1) {
  fail(`entry.png is ${width}x${height} pixels, outside the 1x1..${MAX_SIDE}x${MAX_SIDE} range`);
}

// A whole PNG ends with its IEND chunk: a zero length, the letters IEND,
// and a CRC. A file cut short has no proper ending.
const tail = bytes.subarray(bytes.length - 12);
if (tail.readUInt32BE(0) !== 0 || tail.toString('ascii', 4, 8) !== 'IEND') {
  fail('entry.png is truncated (no IEND chunk at the end)');
}

copyFileSync(source, target);
const written = statSync(target).size;
if (written !== bytes.length) fail(`wrote ${written} bytes but entry.png holds ${bytes.length}`);
console.log(`main.ts: wrote ${target} (${width}x${height}, ${bytes.length} bytes)`);
