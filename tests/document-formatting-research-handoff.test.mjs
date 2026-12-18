import assert from 'node:assert/strict';
import { assertRetiredArticle, readSource, serviceContract } from './helpers/current-contracts.mjs';

assertRetiredArticle('research', 'document-formatting-accessibility-acceptance-research');
const { service, playbook } = serviceContract('document-formatting');
assert.match(playbook.workflow.join(' '), /elements requiring author approval/);
assert.match(playbook.faq.answer, /accessibility or document owner to verify/);
assert.ok(service.faqs.some(({ answer }) => answer.includes('authorized legal owner') && answer.includes('approves the result')));
const renderer = readSource('app/research/[slug]/page.tsx');
assert.match(renderer, /modifiedTime:\s*post\.updated\s*\?\?\s*post\.published/);
assert.match(renderer, /dateModified:\s*post\.updated\s*\?\?\s*post\.published/);
assert.match(renderer, /Updated <time dateTime=\{post\.updated\}>\{post\.updated\}<\/time>/);
console.log('PASS: retired accessibility study stays unpublished; document formatting preserves owner review and research metadata');
