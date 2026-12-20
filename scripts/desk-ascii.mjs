import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { desk } from '../content/media.mjs';

// Each ramp goes from sparse shadows to dense lights. The choice of
// character also lets the page restore the dusk colors without a bitmap.
const levels = [16, 21, 28, 36, 46, 58, 72, 83, 96, 110, 139];
const cool = ' .:-=+*xO%#@';
const dusk = ' .:-=+*vwBXH';
const warm = ' .:-!?iua8MW';

/** @param {number} dx @param {number} dy */
function edgeStroke(dx, dy) {
  if (Math.abs(dx) > 1.9 * Math.abs(dy)) return '|';
  if (Math.abs(dy) > 1.9 * Math.abs(dx)) return '=';
  return dx * dy > 0 ? '/' : '\\';
}

/**
 * @param {Uint8Array} rgb
 * @param {number} width
 * @param {number} height
 * @param {number} columns
 * @param {number} rows
 */
export function toAscii(rgb, width, height, columns, rows) {
  if (![width, height, columns, rows].every((n) => Number.isSafeInteger(n) && n > 0) ||
      rgb.length !== width * height * 3 || columns > width || rows > height) {
    throw new RangeError('Expected an RGB frame and a character grid that fits inside it.');
  }
  const cells = Array.from({ length: rows }, (_, row) => {
    const top = Math.round(row * height / rows);
    const bottom = Math.round((row + 1) * height / rows);
    return Array.from({ length: columns }, (_, column) => {
      const left = Math.round(column * width / columns);
      const right = Math.round((column + 1) * width / columns);
      let total = 0, peak = 0, tint = 0, energy = 0, dx = 0, dy = 0;
      for (let y = top; y < bottom; y++) {
        for (let x = left; x < right; x++) {
          const i = (y * width + x) * 3;
          const r = rgb[i], g = rgb[i + 1], b = rgb[i + 2];
          const light = .2126 * r + .7152 * g + .0722 * b;
          total += light;
          peak = Math.max(peak, light);
          energy += light * light;
          tint += (r - b) * light * light;
          // First moments estimate how the brightness changes across the cell.
          dx += ((x + .5 - left) / (right - left) - .5) * light;
          dy += ((y + .5 - top) / (bottom - top) - .5) * light;
        }
      }
      const area = (right - left) * (bottom - top);
      return { mean: total / area, peak, tint: energy ? tint / energy : 0, dx: dx / area, dy: dy / area };
    });
  });
  return cells.map((line, y) => line.map(({ mean, peak, tint, dx, dy }, x) => {
    // Restore local contrast and let tiny lights contribute to the result.
    const nearby = (line[x - 1]?.mean ?? mean) + (line[x + 1]?.mean ?? mean)
      + (cells[y - 1]?.[x].mean ?? mean) + (cells[y + 1]?.[x].mean ?? mean);
    const value = mean + .8 * (mean - nearby / 4) + .19 * (peak - mean);
    if (Math.hypot(dx, dy) > 5 && value < 100 && tint <= 20) return edgeStroke(dx, dy);
    const ramp = tint > 20 ? warm : tint > -43 ? dusk : cool;
    return ramp[levels.filter((level) => value >= level).length];
  }).join('').trimEnd()).join('\n') + '\n';
}

// Run only when the illustration changes. Normal builds read the checked-in text.
if (import.meta.main) {
  const { width, height, mimic } = desk;
  const composite = [
    `[1:v]scale=${mimic.size}:${mimic.size}:flags=area,colorchannelmixer=rr=0.82:gg=0.82:bb=0.82[m]`,
    `[0:v][m]overlay=x=${mimic.x}:y=${mimic.y}:format=rgb`,
  ].join(';');
  const rgb = execFileSync('ffmpeg', [
    '-v', 'error', '-nostdin', '-i', desk.src, '-i', mimic.src,
    '-filter_complex', composite,
    '-frames:v', '1', '-pix_fmt', 'rgb24', '-f', 'rawvideo', 'pipe:1',
  ], { cwd: new URL('../', import.meta.url), maxBuffer: width * height * 3, timeout: 15_000 });

  for (const [name, rows] of /** @type {const} */ ([['wide', 54], ['compact', 36]])) {
    const text = toAscii(rgb, width, height, rows * 3, rows);
    writeFileSync(new URL(`../content/desk-${name}.txt`, import.meta.url), text);
  }
}
