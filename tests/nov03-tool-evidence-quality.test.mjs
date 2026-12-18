import assert from 'node:assert/strict';
import { assertRetiredArticle, publication, readSource, serviceContract } from './helpers/current-contracts.mjs';

assertRetiredArticle('blog', 'oa03-tool-evidence-screening');
const guideSlug = 'outsource-virtual-assistant-philippines';
assert.ok(publication.blogPosts.some((post) => post.slug === guideSlug));
const guide = publication.blogDetails[guideSlug];
assert.ok(guide.sources.some((source) => source.url === 'https://csrc.nist.gov/pubs/sp/800/46/r2/final'));
assert.ok(guide.sources.some((source) => source.url.startsWith('https://www.cisa.gov/')));
assert.ok(guide.sections.some((section) => /work sample/.test(section.title) && section.paragraphs.some((p) => /accuracy, questions asked.*escalation/.test(p))));
assert.ok(guide.faqs.some((faq) => /separate user.*multi-factor authentication.*sensitive approvals inside your team/.test(faq.answer)));
const { playbook } = serviceContract('recruitment-scheduling');
assert.match(playbook.faq.answer, /Candidate evaluation and hiring decisions remain with the authorized recruiter or hiring manager/);
const page = readSource('app/blog/[slug]/page.tsx');
assert.match(page, /const postUpdated = 'updated' in post \? post\.updated : undefined;/);
assert.match(page, /const updated='updated' in post/);
console.log('PASS: retired tool-evidence guide stays unpublished; current hiring guide keeps sourced screening and access safeguards');
