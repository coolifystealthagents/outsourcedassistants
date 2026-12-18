import assert from 'node:assert/strict';
import { assertRetiredArticle, serviceContract } from './helpers/current-contracts.mjs';

assertRetiredArticle('blog', 'meeting-preparation-assistant-sop');
const { service, playbook } = serviceContract('meeting-preparation');
assert.match(service.work.join(' '), /Record accepted actions and unresolved questions/);
assert.match(playbook.workflow.join(' '), /Confirm the meeting objective, participants and decisions needed with the facilitator/);
assert.match(playbook.workflow.join(' '), /send it for facilitator confirmation/);
assert.match(playbook.scenarios.join(' '), /agenda.*facilitator approval/);
assert.match(playbook.faq.answer, /approved access and distribution process.*sharing authority/);
console.log('PASS: retired meeting guide stays unpublished; meeting service preserves facilitator and distribution authority');
