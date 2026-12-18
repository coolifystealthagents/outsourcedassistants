import assert from 'node:assert/strict';
import { assertRetiredArticle, serviceContract } from './helpers/current-contracts.mjs';

assertRetiredArticle('research', 'outsourcedassistants-invoice-exception-study-oct28');
const { service, playbook } = serviceContract('expense-administration');
assert.match(service.work.join(' '), /Route missing, duplicate, or policy exception items/);
assert.match(playbook.output, /receipt references, required fields, held duplicates/);
assert.match(playbook.workflow.join(' '), /Send finance the documented review queue.*after approval/);
assert.match(playbook.faq.answer, /Reimbursement approval, policy interpretation and payment stay with the authorized finance team/);
console.log('PASS: retired invoice study stays unpublished; expense service retains evidence and finance-owner authority');
