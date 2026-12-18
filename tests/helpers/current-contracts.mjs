import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import ts from 'typescript';

const root = new URL('../../', import.meta.url);
export const readSource = (path) => readFileSync(new URL(path, root), 'utf8');
export const readJson = (path) => JSON.parse(readSource(path));

export async function loadDataModule(path) {
  const source = readSource(path);
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  return import('data:text/javascript;base64,' + Buffer.from(outputText).toString('base64'));
}

export const publication = await loadDataModule('app/data.ts');
export const refresh = readJson('app/refresh-data.json');
const aug19Meta = readJson('app/aug19-meta.json');
const { servicePlaybooks } = await loadDataModule('app/services/service-playbooks.ts');
const { assistantBriefs } = await loadDataModule('app/services/assistant-briefs.ts');

// The content-pruning release deliberately removed these articles from publication.
export function assertRetiredArticle(kind, slug) {
  const posts = kind === 'blog' ? publication.blogPosts : publication.researchPosts;
  assert.ok(!posts.some((post) => post.slug === slug), `${slug} must remain out of the publication registry`);
  assert.ok(!aug19Meta[slug], `${slug} must remain out of the static article registry`);
  assert.ok(!existsSync(new URL(`app/${kind}/${slug}/page.tsx`, root)), `${slug} must not have an explicit page`);
}

export function serviceContract(slug) {
  const service = refresh.services.find((item) => item.slug === slug);
  const playbook = servicePlaybooks[slug];
  const brief = assistantBriefs[slug];
  assert.ok(service && playbook, `${slug} must have a current service page and playbook`);
  assert.ok(publication.services.some((item) => item.slug === slug), `${slug} must remain in the sitemap service registry`);
  assert.ok(service.boundaries.includes('Consequential approvals remain with an authorized client owner'));
  assert.ok(service.boundaries.some((boundary) => boundary.includes('documented escalation path')));
  assert.ok(service.outputs.some((output) => output.includes('Handoff record with owner and due time')));
  assert.equal(playbook.workflow.length, 3);
  assert.ok(playbook.output && playbook.faq.question && playbook.faq.answer);
  return { service, playbook, brief };
}
