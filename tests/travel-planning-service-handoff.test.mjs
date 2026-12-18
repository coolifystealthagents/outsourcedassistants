import assert from 'node:assert/strict';
import { assertRetiredArticle, serviceContract } from './helpers/current-contracts.mjs';

assertRetiredArticle('blog', 'remote-assistant-travel-planning-checklist');
const { service, playbook, brief } = serviceContract('travel-planning-support');
assert.match(service.work.join(' '), /Route the shortlist for approval before purchase/);
assert.match(brief.example, /The traveler or delegated approver chooses the option before it is booked/);
assert.match(brief.faq.answer, /travel approver handles exceptions and nonrefundable commitments/);
assert.match(playbook.starter, /approved system for any identity or payment information/);
console.log('PASS: retired travel guide stays unpublished; travel service protects booking and approval decisions');
