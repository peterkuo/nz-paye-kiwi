// Custom minimalist NZ PAYE take-home split icon (#f5f3ec + #d9a441 on #1f5c4b pounamu green).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function inRoundedRect(x, y, rx, ry, rw, rh, rad) {
  const cx = Math.max(rx + rad, Math.min(rx + rw - rad, x));
  const cy = Math.max(ry + rad, Math.min(ry + rh - rad, y));
  return x >= rx && x <= rx + rw && y >= ry && y <= ry + rh && Math.hypot(x - cx, y - cy) <= rad;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const rad = n * 0.045;
  const dotR = n * 0.068;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x + 0.5;
      const v = y + 0.5;
      // Three ascending stepped take-home / tax / KiwiSaver bars + accent highlight dot
      const bar1 = inRoundedRect(u, v, n * 0.20, n * 0.52, n * 0.16, n * 0.26, rad);
      const bar2 = inRoundedRect(u, v, n * 0.42, n * 0.36, n * 0.16, n * 0.42, rad);
      const bar3 = inRoundedRect(u, v, n * 0.64, n * 0.22, n * 0.16, n * 0.56, rad);
      const dot = Math.hypot(u - n * 0.28, v - n * 0.30) < dotR;
      const color = dot ? 0xd9a441 : (bar1 || bar2 || bar3) ? 0xf5f3ec : 0x1f5c4b;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
