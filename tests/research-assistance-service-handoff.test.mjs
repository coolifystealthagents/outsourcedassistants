import assert from 'node:assert/strict';
import { assertRetiredArticle, serviceContract } from './helpers/current-contracts.mjs';

assertRetiredArticle('blog', 'research-assistant-brief-template');
const { service, playbook, brief } = serviceContract('research-assistance');
assert.match(service.work.join(' '), /Search approved source types and record retrieval details/);
assert.match(service.work.join(' '), /Flag conflicts, gaps, and items needing owner judgment/);
assert.match(playbook.faq.answer, /decision owner reviews relevance, interpretation and recommendations before acting/);
assert.match(brief.output, /outreach owner approves targeting and contact rules/);
console.log('PASS: retired research guide stays unpublished; research service preserves source and decision ownership');
