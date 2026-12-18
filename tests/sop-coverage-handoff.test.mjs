import assert from 'node:assert/strict';
import { assertRetiredArticle, readSource, serviceContract } from './helpers/current-contracts.mjs';

assertRetiredArticle('research', 'outsourcedassistants-sop-coverage-audit-oct27');
const { service, playbook } = serviceContract('project-coordination');
assert.match(service.work.join(' '), /approved tracker with source notes/);
assert.match(playbook.starter, /escalation path for scope changes/);
assert.match(playbook.faq.answer, /Milestone commitments and scope decisions remain with the project owner/);
const renderer = readSource('app/research/[slug]/page.tsx');
assert.match(renderer, /href=\{post\.nextDecision\.href\}/);
assert.match(renderer, /modifiedTime:\s*post\.updated\s*\?\?\s*post\.published/);
assert.match(renderer, /dateModified:\s*post\.updated\s*\?\?\s*post\.published/);
console.log('PASS: retired SOP study stays unpublished; project coordination preserves owner decisions and research handoff rendering');
