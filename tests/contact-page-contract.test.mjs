import assert from 'node:assert/strict';
import { publication, readSource, refresh } from './helpers/current-contracts.mjs';

const page = readSource('app/contact-us/page.tsx');
const experience = readSource('app/inner-pages.tsx');
const form = readSource('app/contact-us/StandardContactForm.tsx');
const handler = readSource('app/api/contact/route.ts');

assert.equal(publication.site.url, 'https://outsourcedassistants.com');
assert.match(page, /const pageUrl = `\${site\.url}\/contact-us`/);
assert.match(page, /alternates: \{ canonical: pageUrl \}/);
assert.match(page, /'@type': 'ContactPage'/);
assert.match(page, /<JsonLd data=\{contactSchema\} \/>/);
assert.match(page, /url: pageUrl/);
assert.ok(refresh.contact.trim());
assert.match(experience, /aria-labelledby="contact-title"/);
assert.match(experience, /<h1 id="contact-title">\{c\.contact\}<\/h1>/);
assert.match(experience, /id="consultation-form"/);
assert.match(page, /<StandardContactForm endpoint="\/api\/contact" encoding="form"\s*\/>/);
const formTag = form.match(/<form\b[^>]*>/)?.[0];
assert.ok(formTag);
for (const attribute of ['action={endpoint}', 'method="post"', 'onSubmit={submit}', 'id="contactPageForm"']) {
  assert.ok(formTag.includes(attribute), `missing native form attribute: ${attribute}`);
}
assert.match(form, /name="email" type="email" required/);
assert.match(form, /name="message" rows=\{4\} required/);
assert.match(form, /window\.location\.assign\("\/thank-you"\)/);
assert.match(handler, /NextResponse\.redirect\(new URL\('\/thank-you\?lead=accepted', 'https:\/\/outsourcedassistants\.com'\),303\)/);
console.log('PASS: current contact canonical, ContactPage schema, accessible heading, and native form contract');
