import assert from 'node:assert/strict';
import { assertRetiredArticle, serviceContract } from './helpers/current-contracts.mjs';

assertRetiredArticle('blog', 'expense-administration-assistant-controls');
const { service, playbook } = serviceContract('expense-administration');
assert.match(service.work.join(' '), /Enter complete routine records without approving them/);
assert.match(playbook.workflow.join(' '), /hold missing, potentially duplicate or out-of-policy records/);
assert.match(playbook.faq.answer, /Reimbursement approval, policy interpretation and payment stay with the authorized finance team/);
console.log('PASS: retired expense guide stays unpublished; reimbursement and payment remain with finance');
