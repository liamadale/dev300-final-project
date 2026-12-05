// Turns the hero photo into ASCII art for the paper page.
//   npm run ascii
// Reads src/assets/ascii/ibm-pc.avif and writes src/assets/ascii/ibm-pc.json, which
// src/components/AsciiHero.astro renders. Rerun it after changing any setting below.
//
// Each cell gets either a line character (| / \ - _) where the photo has a strong edge,
// or a character from RAMP for its brightness. The PC is traced by hand (SUBJECT) and
// drawn at full strength; everything else is dimmed, because the wall behind it is
// actually brighter than the PC's shaded side and would otherwise swallow it.
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const SRC = fileURLToPath(new URL('../src/assets/ascii/ibm-pc.avif', import.meta.url));
const OUT = fileURLToPath(new URL('../src/assets/ascii/ibm-pc.json', import.meta.url));

const COLS = 132;
// One character cell is 0.6em wide (IBM Plex Mono) and LINE_HEIGHT em tall.
// AsciiHero.astro reads this value from the JSON, so the two always match.
const LINE_HEIGHT = 1.1;
// All coordinates below are pixels in the original 881x881 photo.
// The crop: the PC, keyboard and front of the desk.
const CROP = { left: 40, top: 40, width: 800, height: 520 };
// Outlines of the monitor, system unit and keyboard.
const SUBJECT = [
  [[70, 95], [235, 58], [468, 60], [500, 262], [330, 362], [78, 335]],
  [[85, 330], [300, 352], [548, 288], [566, 418], [405, 512], [300, 518], [88, 470]],
  [[345, 492], [592, 372], [716, 424], [520, 562], [352, 528]],
];
// Dark to bright. The first character is a blank cell.
const RAMP = " .'`,:;-~=+*xo#%@";
// How strong the background is next to the PC (0 to 1).
const BACKGROUND = 0.42;
// Share of cells (by edge strength) drawn as line characters, on the PC and off it.
const EDGE_SHARE = { subject: 0.24, background: 0.035 };
// Brightness curve per area: below 1 lifts the midtones, so the PC's beige surfaces fill in.
const GAMMA = { subject: 0.6, background: 1.1 };

const ROWS = Math.round((COLS * CROP.height) / CROP.width / (LINE_HEIGHT / 0.6));

// Sample at SS x SS pixels per cell, so edges and their direction can be measured inside each cell.
const SS = 6;
const W = COLS * SS;
const H = ROWS * SS;
const { data } = await sharp(SRC)
  .extract(CROP)
  .resize(W, H, { fit: 'fill' })
  .greyscale()
  .raw()
  .toBuffer({ resolveWithObject: true });

const px = (x, y) => data[Math.min(H - 1, Math.max(0, y)) * W + Math.min(W - 1, Math.max(0, x))] / 255;

const inPoly = (x, y, poly) => {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};

// Per cell: mean brightness, edge strength and edge direction (from the structure tensor,
// which averages gradient directions without opposite sides cancelling out).
const cells = [];
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    let sum = 0, jxx = 0, jyy = 0, jxy = 0, low = 0, wsum = 0;
    for (let y = r * SS; y < (r + 1) * SS; y++) {
      for (let x = c * SS; x < (c + 1) * SS; x++) {
        sum += px(x, y);
        const gx = px(x + 1, y - 1) + 2 * px(x + 1, y) + px(x + 1, y + 1) - px(x - 1, y - 1) - 2 * px(x - 1, y) - px(x - 1, y + 1);
        const gy = px(x - 1, y + 1) + 2 * px(x, y + 1) + px(x + 1, y + 1) - px(x - 1, y - 1) - 2 * px(x, y - 1) - px(x + 1, y - 1);
        jxx += gx * gx; jyy += gy * gy; jxy += gx * gy;
        const m = gx * gx + gy * gy;
        low += m * (y - r * SS >= SS / 2 ? 1 : 0);
        wsum += m;
      }
    }
    const n = SS * SS;
    const photoX = CROP.left + ((c + 0.5) / COLS) * CROP.width;
    const photoY = CROP.top + ((r + 0.5) / ROWS) * CROP.height;
    cells.push({
      lum: sum / n,
      // Coherent edge strength: high for a clean line, low for noise or texture.
      edge: Math.sqrt((jxx - jyy) ** 2 + 4 * jxy ** 2) / n,
      // Direction of the gradient; the edge runs at right angles to it.
      angle: 0.5 * Math.atan2(2 * jxy, jxx - jyy),
      // Whether the edge sits in the lower half of the cell (then "_" rather than "-").
      low: wsum > 0 && low / wsum > 0.6,
      subject: SUBJECT.some((p) => inPoly(photoX, photoY, p)),
    });
  }
}

const quantile = (values, q) => {
  const s = [...values].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(s.length * q))];
};
const group = (subject) => cells.filter((cell) => cell.subject === subject);
const stats = Object.fromEntries(
  [['subject', true], ['background', false]].map(([name, flag]) => {
    const g = group(flag);
    const lums = g.map((cell) => cell.lum);
    return [name, {
      lo: quantile(lums, 0.04),
      hi: quantile(lums, 0.99),
      edge: quantile(g.map((cell) => cell.edge), 1 - EDGE_SHARE[name]),
    }];
  }),
);

const lineChar = (angle, low) => {
  // angle is the gradient direction with y pointing down; turn it into the edge's direction.
  const deg = ((((angle * 180) / Math.PI + 90) % 180) + 180) % 180;
  if (deg < 22.5 || deg >= 157.5) return low ? '_' : '-';
  if (deg < 67.5) return '\\';
  if (deg < 112.5) return '|';
  return '/';
};

// art: the characters. glow: 0-9 per cell, how bright the page draws each one.
const art = [];
const glow = [];
for (let r = 0; r < ROWS; r++) {
  let line = '';
  let tones = '';
  for (let c = 0; c < COLS; c++) {
    const cell = cells[r * COLS + c];
    const s = stats[cell.subject ? 'subject' : 'background'];
    const weight = cell.subject ? 1 : BACKGROUND;
    // Fade the frame's outer edges so the picture has no hard border.
    const fx = Math.min(c, COLS - 1 - c) / (COLS * 0.08);
    const fy = Math.min(r, ROWS - 1 - r) / (ROWS * 0.1);
    const fade = Math.min(1, fx, fy);
    const area = cell.subject ? 'subject' : 'background';
    const l = Math.pow(Math.min(1, Math.max(0, (cell.lum - s.lo) / (s.hi - s.lo))), GAMMA[area]);
    let ch;
    let tone;
    if (cell.edge >= s.edge && fade > 0.3) {
      ch = lineChar(cell.angle, cell.low);
      tone = Math.min(1, 0.55 + 0.45 * Math.min(1, cell.edge / (s.edge * 3))) * weight * fade;
    } else {
      tone = l * weight * fade;
      ch = RAMP[Math.round(tone * (RAMP.length - 1))];
    }
    if (ch === ' ') tone = 0;
    line += ch;
    tones += Math.round(tone * 9);
  }
  art.push(line);
  glow.push(tones);
}

await writeFile(OUT, JSON.stringify({ cols: COLS, rows: ROWS, lineHeight: LINE_HEIGHT, art, glow }) + '\n');
console.log(art.join('\n'));
console.log({ cols: COLS, rows: ROWS });
