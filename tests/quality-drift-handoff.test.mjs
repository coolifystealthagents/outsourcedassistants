import assert from 'node:assert/strict';
import { assertRetiredArticle, serviceContract } from './helpers/current-contracts.mjs';

assertRetiredArticle('research', 'outsourcedassistants-quality-drift-study-oct28');
const { service, playbook } = serviceContract('operations-reporting');
assert.match(service.controls.join(' '), /Required-field completeness sample.*Exception ownership and closure review/);
assert.match(playbook.output, /reconciled metrics, source links, missing-input and correction notes/);
assert.match(playbook.workflow.join(' '), /Prepare a versioned report for manager review/);
assert.match(playbook.faq.answer, /Business interpretation and decisions about corrective action remain with the responsible manager/);
console.log('PASS: retired quality-drift study stays unpublished; reporting service retains traceable corrections and manager decisions');
