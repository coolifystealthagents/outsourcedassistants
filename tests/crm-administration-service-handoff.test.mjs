import assert from 'node:assert/strict';
import { assertRetiredArticle, serviceContract } from './helpers/current-contracts.mjs';

assertRetiredArticle('blog', 'crm-administration-virtual-assistant-guide');
const { service, playbook, brief } = serviceContract('crm-administration');
assert.match(service.work.join(' '), /Route duplicates, ownership, and consent questions/);
assert.match(brief.faq.answer, /Route forecast, qualification, or ownership decisions to the sales owner/);
assert.match(playbook.starter, /owner responsible for protected fields and consent/);
assert.match(playbook.scenarios.join(' '), /hold the ownership or merge decision for the sales owner/);
console.log('PASS: retired CRM guide stays unpublished; CRM service preserves controlled field and merge decisions');
