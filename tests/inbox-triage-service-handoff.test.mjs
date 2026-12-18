import assert from 'node:assert/strict';
import { assertRetiredArticle, serviceContract } from './helpers/current-contracts.mjs';

assertRetiredArticle('blog', 'virtual-assistant-inbox-triage-workflow');
const { service, playbook, brief } = serviceContract('inbox-triage');
assert.match(service.work.join(' '), /Draft replies from approved examples/);
assert.match(brief.faq.answer, /Use drafts when a reply involves a commitment, pricing, sensitive information/);
assert.match(playbook.starter, /allowed send permissions and the owner for each escalation type/);
assert.match(playbook.scenarios.join(' '), /payment commitment.*authorized owner to review/);
console.log('PASS: retired inbox guide stays unpublished; inbox service preserves review and send permissions');
