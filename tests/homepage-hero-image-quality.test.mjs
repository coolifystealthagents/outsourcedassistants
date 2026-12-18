import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadDataModule, readSource, refresh } from './helpers/current-contracts.mjs';

const page = readSource('app/distinct-pages.tsx');
const css = readSource('app/refresh.css');
const layout = readSource('app/layout.tsx');
const { servicePhotoFraming } = await loadDataModule('app/services/service-photo-framing.ts');

function webpDimensions(src) {
  const buffer = readFileSync(new URL(`../public${src}`, import.meta.url));
  assert.equal(buffer.toString('ascii', 0, 4), 'RIFF');
  assert.equal(buffer.toString('ascii', 8, 12), 'WEBP');
  const chunk = buffer.toString('ascii', 12, 16);
  if (chunk === 'VP8X') {
    return { width: buffer.readUIntLE(24, 3) + 1, height: buffer.readUIntLE(27, 3) + 1 };
  }
  if (chunk === 'VP8L') {
    const bits = buffer.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
  }
  assert.equal(chunk, 'VP8 ');
  assert.equal(buffer.toString('hex', 23, 26), '9d012a');
  return { width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff };
}

test('homepage triptych and service card photographs use truthful dimensions', () => {
  assert.match(page, /<div className="dx-triptych"><Photo priority src=\{d\.services\[0\]\.image\}[^>]*\/><Photo priority src=\{d\.homeImage\}[^>]*\/><Photo priority src=\{d\.services\[1\]\.image\}/);
  assert.match(page, /width=\{dimensions\.width\} height=\{dimensions\.height\}/);
  assert.match(page, /width=\{servicePhotoFraming\[s\.slug\]\.width\} height=\{servicePhotoFraming\[s\.slug\]\.height\}/);
  for (const service of refresh.services) {
    const { width, height } = servicePhotoFraming[service.slug];
    assert.deepEqual(webpDimensions(service.image), { width, height }, service.slug);
  }
  for (const image of [refresh.homeImage, refresh.servicesImage, refresh.blogImage, refresh.researchImage]) {
    assert.deepEqual(webpDimensions(image), { width: 2200, height: 1467 });
  }
  assert.match(layout, /url: '\/brand\/stealth-agents-team-bacolod\.jpg', width: 1906, height: 1080/);
});

test('homepage stock photography is contained and proportionally cropped across responsive triptych layouts', () => {
  assert.match(css, /\.dx-photo\{overflow:hidden;position:relative\}/);
  assert.match(css, /\.dx-photo img\{[^}]*width:100%;height:100%;object-fit:cover/);
  assert.doesNotMatch(css, /\.dx-photo img\{[^}]*object-fit:fill/);
  assert.match(css, /\.dx-triptych\{display:grid;grid-template-columns:1fr 1\.45fr 1fr/);
  assert.match(css, /\.dx-triptych\{grid-template-columns:1fr 1\.2fr;gap:10px\}/);
});
