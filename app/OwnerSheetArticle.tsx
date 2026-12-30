import fs from 'node:fs';
import path from 'node:path';
import { Fragment } from 'react';
import { Footer, Header, JsonLd } from './components';

type Block =
  | { kind: 'p'; text: string }
  | { kind: 'table'; rows: string[][] }
  | { kind: 'ul'; items: string[] };
type Section = { heading: string; id: string; blocks: Block[] };

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function loadArticle(slug: string) {
  const raw = fs.readFileSync(path.join(process.cwd(), 'content', 'blog', slug + '.md'), 'utf8');
  const body = raw.replace(/^---[\s\S]*?---\s*/, '').trim();
  const chunks = body.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
  const intro: Block[] = [];
  const sections: Section[] = [];
  let current: Section | null = null;
  for (const chunk of chunks) {
    if (chunk.startsWith('# ')) continue;
    if (chunk.startsWith('## ')) {
      const heading = chunk.slice(3).trim();
      current = { heading, id: slugify(heading), blocks: [] };
      sections.push(current);
      continue;
    }
    const target = current ? current.blocks : intro;
    if (chunk.startsWith('|')) {
      const rows = chunk
        .split('\n')
        .map((line) =>
          line
            .trim()
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((cell) => cell.trim())
        )
        .filter((row, index) => !(index === 1 && row.every((cell) => /^:?-{3,}:?$/.test(cell))));
      target.push({ kind: 'table', rows });
    } else if (chunk.split('\n').every((line) => line.startsWith('- '))) {
      target.push({ kind: 'ul', items: chunk.split('\n').map((line) => line.replace(/^- /, '')) });
    } else {
      target.push({ kind: 'p', text: chunk.replace(/\n/g, ' ') });
    }
  }
  const references = sections.find((section) => section.heading.toLowerCase() === 'references');
  const contentSections = sections.filter((section) => section !== references);
  return { intro, sections: contentSections, references };
}

function renderInline(text: string, keyPrefix: string) {
  const parts: React.ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      <a key={`${keyPrefix}-link-${index++}`} href={match[2]}>
        {match[1]}
      </a>
    );
    last = pattern.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function renderReference(item: string, key: string) {
  const match = item.match(/^(.*?)\s+(https?:\/\/\S+)$/);
  if (!match) return item;
  return (
    <>
      {match[1]} <a href={match[2]} rel="noreferrer">{match[2]}</a>
    </>
  );
}

function renderBlocks(blocks: Block[], keyPrefix: string, referenceList = false) {
  return blocks.map((block, index) => {
    if (block.kind === 'table') {
      return (
        <div className="owner-table-wrap" key={`${keyPrefix}-table-${index}`}>
          <table>
            <thead>
              <tr>
                {block.rows[0].map((cell, cellIndex) => (
                  <th key={cellIndex} scope="col">{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.slice(1).map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    if (block.kind === 'ul') {
      return (
        <ul key={`${keyPrefix}-list-${index}`}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex}>{referenceList ? renderReference(item, `${keyPrefix}-${index}-${itemIndex}`) : item}</li>
          ))}
        </ul>
      );
    }
    return <p key={`${keyPrefix}-p-${index}`}>{renderInline(block.text, `${keyPrefix}-p-${index}`)}</p>;
  });
}

function SectionView({ section, referenceList = false }: { section: Section; referenceList?: boolean }) {
  return (
    <section aria-labelledby={section.id}>
      <h2 id={section.id}>{section.heading}</h2>
      {renderBlocks(section.blocks, section.id, referenceList)}
    </section>
  );
}

type Banner = { eyebrow: string; title: string; body: string; cta: string; href: string };

function BannerView({ banner, index }: { banner: Banner; index: number }) {
  return (
    <aside className="article-banner owner-banner" data-article-banner={index} data-owner-banner aria-label={banner.title}>
      <div>
        <p className="owner-banner-eyebrow">{banner.eyebrow}</p>
        <p className="owner-banner-title">{banner.title}</p>
        <p className="owner-banner-text">{banner.body}</p>
      </div>
      <a className="article-cta-button owner-banner-button" data-banner-cta href={banner.href}>
        {banner.cta}
      </a>
    </aside>
  );
}

const BANNERS: Banner[] = [
  {
    eyebrow: 'Administrative support',
    title: 'Hand routine admin work to a vetted assistant.',
    body: 'Start with one queue, clear notes, and a simple weekly review.',
    cta: 'Talk to our team',
    href: '/contact-us',
  },
  {
    eyebrow: 'A clean handoff',
    title: 'Turn a messy handoff into a simple routine.',
    body: 'Share the task, the tools, and the finish line. We help you shape the brief.',
    cta: 'Explore our services',
    href: '/services',
  },
  {
    eyebrow: 'Scope the first task',
    title: 'Ready to plan your first assistant task?',
    body: 'Tell us what fills your day. We will help you choose a safe place to start.',
    cta: 'Contact Us',
    href: '/contact-us',
  },
];

const STYLES = `
.oa-page{padding:32px 0 72px;background:#fbfaf6}
.oa-article{width:min(1200px,calc(100% - 48px));margin:0 auto}
.owner-split-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,420px);gap:40px;align-items:center;margin:0 0 34px}
.owner-hero-eyebrow{margin:0 0 10px;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#8a3b46}
.owner-hero-copy h1{margin:0 0 14px;font-size:clamp(40px,4.2vw,58px);line-height:1.05;letter-spacing:-.02em;color:#1c2a2a}
.owner-hero-lead{margin:0 0 12px;font-size:clamp(17px,1.6vw,20px);line-height:1.5;color:#3c4d4b}
.owner-hero-date{margin:0;font-size:14px;color:#6b5f58}
.owner-hero-media{margin:0;border-radius:18px;overflow:hidden;box-shadow:0 16px 40px rgba(24,43,43,.14)}
.owner-hero-media img{display:block;width:100%;height:auto;aspect-ratio:1200/630;object-fit:cover}
.owner-mobile-toc{display:none}
.owner-article-grid{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:44px;align-items:start}
.owner-article-body{min-width:0;max-width:860px;font-size:18px;line-height:1.72;color:#26332f}
.owner-article-body section{margin:0 0 30px}
.owner-article-body h2{margin:38px 0 14px;font-size:clamp(28px,2.6vw,36px);line-height:1.15;color:#1c2a2a;scroll-margin-top:120px}
.owner-article-body p{margin:0 0 20px}
.owner-article-body p a{color:#8a3b46;text-decoration:underline;font-weight:600}
.owner-table-wrap{margin:24px 0 26px;max-width:100%;overflow-x:auto}
.owner-article-body table{width:100%;table-layout:fixed;border-collapse:collapse;font-size:15px;line-height:1.5;background:#fff}
.owner-article-body th,.owner-article-body td{border:1px solid #d8d0c2;padding:10px 12px;text-align:left;vertical-align:top;overflow-wrap:anywhere}
.owner-article-body th{background:#f4eee3;font-weight:800;color:#1c2a2a}
.owner-article-body ul{margin:0 0 20px;padding-left:22px}
.owner-article-body li{margin:0 0 10px;overflow-wrap:anywhere}
.owner-references a{color:#8a3b46;text-decoration:underline}
.owner-banner{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:center;margin:36px 0;padding:26px 30px;border-radius:22px;background:#17324d;color:#fff}
.owner-banner-eyebrow{margin:0 0 6px;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#f1d27a}
.owner-banner-title{margin:0 0 6px;font-size:24px;line-height:1.2;font-weight:800;color:#fff}
.owner-banner-text{margin:0;font-size:16px;line-height:1.5;color:rgba(255,255,255,.86)}
.owner-banner-button{display:inline-flex;align-items:center;justify-content:center;min-height:46px;min-width:44px;padding:12px 24px;border-radius:999px;background:#fff;color:#17324d;font-weight:800;font-size:15px;line-height:1.2;text-decoration:none;white-space:nowrap}
.owner-article-rail{position:sticky;top:108px;align-self:start;height:calc(100dvh - 116px);display:flex;flex-direction:column;gap:16px;min-width:0}
.owner-toc-card{margin:0;padding:16px 18px;border:1px solid #d8d0c2;border-radius:14px;background:#fff;box-shadow:0 8px 22px rgba(24,43,43,.06)}
.owner-toc-title{margin:0 0 10px;font-size:12px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:#6b5f58}
.owner-toc-card ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.owner-toc-card a{display:block;padding:2px 0;font-size:15px;line-height:1.4;color:#22302f;text-decoration:none;font-weight:600}
.owner-toc-card a:hover,.owner-toc-card a:focus-visible{text-decoration:underline;color:#8a3b46}
.owner-consult-card{padding:18px;border:1px solid #e2d8c9;border-radius:14px;background:#fbf6ec}
.owner-consult-title{margin:0 0 8px;font-size:18px;line-height:1.25;font-weight:800;color:#1c2a2a}
.owner-consult-text{margin:0 0 14px;font-size:14px;line-height:1.5;color:#40504c}
.owner-article-rail .owner-rail-cta{display:flex;align-items:center;justify-content:center;min-height:46px;min-width:44px;padding:12px 18px;border-radius:999px;background-color:#773b47;color:#fff;font-size:15px;font-weight:800;line-height:1.2;text-align:center;text-decoration:none}
@media(max-width:1023px){
.oa-article{width:calc(100% - 32px)}
.oa-page{padding:22px 0 56px}
.owner-split-hero{grid-template-columns:1fr;gap:22px;margin-bottom:22px}
.owner-hero-media{max-width:720px}
.owner-mobile-toc{display:block;position:static;margin:0 0 22px;border:1px solid #d8d0c2;border-radius:14px;background:#fff}
.owner-mobile-toc summary{display:flex;align-items:center;justify-content:space-between;min-height:50px;padding:0 18px;font-weight:800;cursor:pointer;list-style:none}
.owner-mobile-toc summary::-webkit-details-marker{display:none}
.owner-mobile-toc summary::after{content:"+";font-size:20px}
.owner-mobile-toc[open] summary::after{content:"-"}
.owner-mobile-toc nav{display:grid;gap:8px;padding:0 18px 16px}
.owner-mobile-toc a{font-size:15px;line-height:1.4;color:#22302f;text-decoration:none;font-weight:600}
.owner-article-grid{grid-template-columns:1fr;gap:0}
.owner-article-rail{display:none}
.owner-article-body{max-width:none;font-size:17px}
.owner-banner{grid-template-columns:1fr;padding:22px}
.owner-banner-button{justify-self:start}
}
@media(max-width:640px){
.owner-article-body table{font-size:13px}
.owner-article-body th,.owner-article-body td{padding:8px 6px}
.owner-banner-title{font-size:21px}
}
`;

export default function OwnerSheetArticle({
  slug,
  title,
  description,
  image,
  published,
  minutes,
}: {
  slug: string;
  title: string;
  description: string;
  image: string;
  published: string;
  minutes: number;
}) {
  const { intro, sections, references } = loadArticle(slug);
  const publishedLabel = new Date(published + 'T00:00:00Z').toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const pageUrl = `https://outsourcedassistants.com/blog/${slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    datePublished: published,
    dateModified: published,
    mainEntityOfPage: pageUrl,
    image: `https://outsourcedassistants.com${image}`,
    author: { '@type': 'Organization', name: 'Outsourced Assistants', url: 'https://outsourcedassistants.com' },
    publisher: { '@type': 'Organization', name: 'Outsourced Assistants', url: 'https://outsourcedassistants.com' },
  };
  return (
    <>
      <style>{STYLES}</style>
      <Header />
      <main className="oa-page" id="main-content">
        <JsonLd data={schema} />
        <article className="oa-article">
          <header className="owner-split-hero" data-owner-hero>
            <div className="owner-hero-copy">
              <p className="owner-hero-eyebrow">Blog · Administrative support</p>
              <h1>{title}</h1>
              <p className="owner-hero-lead">{description}</p>
              <p className="owner-hero-date">
                Published <time dateTime={published}>{publishedLabel}</time> · {minutes} min read
              </p>
            </div>
            <figure className="owner-hero-media">
              <img src={image} alt="Administrative support team reviewing schedules and paperwork at a shared desk" width={1200} height={630} />
            </figure>
          </header>

          <details className="owner-mobile-toc">
            <summary>On this page</summary>
            <nav aria-label="Mobile table of contents">
              {sections.map((section) => (
                <a key={section.id} href={`#${section.id}`}>{section.heading}</a>
              ))}
            </nav>
          </details>

          <div className="owner-article-grid">
            <div className="owner-article-body" data-article-body data-owner-article-body>
              {renderBlocks(intro, 'intro')}
              <BannerView banner={BANNERS[0]} index={1} />
              {sections.map((section, index) => (
                <Fragment key={section.id}>
                  <SectionView section={section} />
                  {index === 2 ? <BannerView banner={BANNERS[1]} index={2} /> : null}
                </Fragment>
              ))}
              <BannerView banner={BANNERS[2]} index={3} />
              {references ? (
                <div className="owner-references">
                  <SectionView section={references} referenceList />
                </div>
              ) : null}
            </div>

            <aside className="owner-article-rail" data-owner-article-rail aria-label="Article sidebar">
              <nav className="owner-toc-card" data-owner-toc aria-label="Table of contents">
                <p className="owner-toc-title">On this page</p>
                <ul>
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`}>{section.heading}</a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="owner-consult-card">
                <p className="owner-consult-title">Need help with daily admin?</p>
                <p className="owner-consult-text">Tell us which task takes the most time. We will help you scope the first handoff.</p>
                <a className="owner-rail-cta" data-owner-rail-cta href="/contact-us">Book a consultation</a>
              </div>
            </aside>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
