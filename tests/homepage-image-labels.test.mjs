import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readSource, refresh } from './helpers/current-contracts.mjs';

const page = readSource('app/page.tsx');
const experience = readSource('app/refresh-experience.tsx');
const distinct = readSource('app/distinct-pages.tsx');
const layout = readSource('app/layout.tsx');

assert.match(page, /<main id="main-content"><HomeExperience\/><\/main>/);
assert.match(experience, /DistinctHome as HomeExperience/);
assert.match(distinct, /function Title\(\).*?<h1>/s);
assert.match(distinct, /function DistinctHome\(\).*?<HomeHero\/>/s);

const photographs = [
  [refresh.homeImage, refresh.homeImageAlt],
  [refresh.blogImage, refresh.blogImageAlt],
  [refresh.researchImage, refresh.researchImageAlt],
  ...refresh.services.slice(0, 6).map((service) => [service.image, service.alt]),
];
for (const [src, alt] of photographs) {
  assert.ok(src.startsWith('/') && !src.startsWith('//'));
  assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), `missing homepage photograph: ${src}`);
  assert.ok(alt.trim(), `missing meaningful label: ${src}`);
}
assert.match(distinct, /<img src=\{src\} alt=\{alt\}/);
assert.match(distinct, /<img src=\{s\.image\} alt=\{s\.alt\}/);
assert.match(distinct, /alt=\{d\.homeImageAlt\}/);
assert.match(distinct, /alt=\{k==='blog'\?d\.blogImageAlt:d\.researchImageAlt\}/);
assert.match(experience, /<img src="\/logo\.svg" alt=""[^>]*\/><b>\{d\.brand\}<\/b>/, 'decorative header logo has adjacent brand text');
assert.match(experience, /<img className="site-footer-brand-icon" src="\/logo\.svg" alt=""[^>]*\/><span>\{d\.brand\}<\/span>/, 'decorative footer logo has adjacent brand text');
assert.match(experience, /<img src="\/refresh-20261113\/stealth-agents-logo\.png"[^>]*alt="StealthAgents"/);
const title = layout.match(/default:\s*(['"])(.*?)\1/s)?.[2];
assert.ok(title && title.length >= 30 && title.length <= 60);
console.log('PASS: current homepage photography, accessible brand labels and metadata title');
