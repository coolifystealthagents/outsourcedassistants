import serviceReviews from "./services/service-reviews.json";
import { assistantBriefs } from './services/assistant-briefs';
import { servicePlaybooks } from './services/service-playbooks';
import { servicePhotoFraming } from './services/service-photo-framing';
import type {ReactNode} from 'react';
import data from './refresh-data.json';
import reviews from './refresh-reviews.json';
import {InnerMotion} from './inner-motion';
import './inner-pages.css';
const d=data;
export type ServiceContent={slug:string;audience:string[];problem:string;inputs:string[];work:string[];outputs:string[];controls:string[];boundaries:string[];scenarios:string[];workflow:string[];faqs:{question:string;answer:string}[];extra?:{title:string;items:string[]}[]};
const c={contact:data.contact,intro:data.intro,focus:data.short,prepare:data.prepare,service:data.eyebrow};
function Button({children='Let’s discuss your needs',href='/contact-us'}:{children?:ReactNode;href?:string}){return <a className="ip-button" href={href}>{children}<span aria-hidden="true">↗</span></a>}
function Items({items}:{items:string[]}){return <ul className="ip-list">{items.map((v,i)=><li key={i}>{v}</li>)}</ul>}
export function InnerReviews(){return <section className="ip-reviews" aria-label="StealthAgents client reviews"><div className="ip-wrap ip-review-heading"><p className="ip-kicker">StealthAgents client reviews</p><h2>People make the difference.</h2></div><div className="ip-review-window"><div className="ip-review-track">{[...reviews,...reviews].map((r,i)=><blockquote key={i} aria-hidden={i>=reviews.length?true:undefined}><p>“{r.quote}”</p><cite>{r.name}</cite></blockquote>)}</div></div><p className="ip-wrap ip-review-source">Client feedback published by <a href="https://stealthagents.com/">StealthAgents</a>, our parent company.</p></section>}
export function Team(){return <section className="ip-team" aria-labelledby="ip-team-title"><div className="ip-wrap ip-team-grid"><figure><img src="/refresh-20261113/bacolod-team.png" width="953" height="540" alt="The StealthAgents team together in Bacolod" loading="lazy"/><figcaption>The people behind your support.</figcaption></figure><div><a className="ip-parent-logo" href="https://stealthagents.com/"><img src="/refresh-20261113/stealth-agents-logo.png" width="149" height="50" alt="StealthAgents"/></a><p className="ip-kicker">Our parent company</p><h2 id="ip-team-title">A real team.<br/>A shared commitment.</h2><p>{d.brand} is a StealthAgents subsidiary. StealthAgents recruits, employs, and supports the professionals delivering your work, with help through matching, onboarding, and ongoing account support.</p><p>You bring the goals and retain the decisions. We help organize the people and day-to-day support around them.</p><a className="ip-text-link" href="https://stealthagents.com/">Meet StealthAgents ↗</a></div></div></section>}
function WorkflowIcon({index}:{index:number}) {
  const paths = [
    <path key="intake" d="M9 3h6v4H9zM9 5H6v16h12V5h-3M9 12h6M9 16h4"/>,
    <path key="work" d="M4 7h16M4 12h10M4 17h8M17 15l2 2 3-4"/>,
    <path key="handoff" d="M7 3h8l4 4v14H7zM15 3v5h4M10 14l2 2 4-4"/>,
  ];
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[index]}</svg>;
}

export function ServiceDetail({content:s}:{content:ServiceContent}) {
  const photo=d.services.find(x=>x.slug===s.slug)!;
  const framing=servicePhotoFraming[s.slug];
  const isPortrait=framing.height > framing.width;
  const photoFrame=framing.squareCrop ? "square" : isPortrait ? "portrait" : "landscape";
  const photoAspect=framing.squareCrop ? "1 / 1" : isPortrait ? "5 / 6" : `${framing.width} / ${framing.height}`;
  const brief=assistantBriefs[s.slug];
  const review=serviceReviews[s.slug as keyof typeof serviceReviews];
  const playbook=servicePlaybooks[s.slug];
  const description=brief?.description ?? photo.description;
  const faqs=[...s.faqs,...(brief?[brief.faq]:[]),playbook.faq];
  const allFaqs=[...faqs,{question:review.question,answer:review.answer}];
  const scenarios=playbook.scenarios ?? s.scenarios;
  const related=d.services.filter(x=>x.slug!==s.slug).slice(0,3);
  const cta=brief?.cta ?? 'Discuss '+photo.title.toLowerCase();
  const steps=['Confirm the brief','Carry out the agreed work','Return the handoff'];
  const schema={'@context':'https://schema.org','@graph':[
    {'@type':'Service',name:photo.title,description,url:'https://'+d.domain+'/services/'+s.slug,image:'https://'+d.domain+photo.image,provider:{'@type':'Organization',name:d.brand,url:'https://'+d.domain}},
    {'@type':'FAQPage',mainEntity:allFaqs.map(x=>({'@type':'Question',name:x.question,acceptedAnswer:{'@type':'Answer',text:x.answer}}))}
  ]};

  return <div className={'ip-page ip-service ip-'+d.theme} data-service-editorial-page="">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <InnerMotion/>
    <header className="ip-service-hero ip-wrap" data-photo-orientation={isPortrait ? "portrait" : "landscape"} data-photo-frame={photoFrame} aria-labelledby="service-title">
      <div className="ip-service-heading">
        <a className="ip-back" href="/services">← All services</a>
        <p className="ip-kicker">{d.brand}</p>
        <h1 id="service-title">{photo.title}</h1>
        <p className="ip-lead">{description}</p>
        <div className="ip-actions"><Button>{cta}</Button><a className="ip-text-link" href="#scope">Explore the scope ↓</a></div>
      </div>
      <figure className="ip-service-photo" style={{aspectRatio:photoAspect}}>
        <img src={photo.image} style={{objectPosition:framing.position}} alt={photo.alt} width={framing.width} height={framing.height} fetchPriority="high"/>
      </figure>
    </header>

    <nav className="ip-wrap service-layout-jumps" aria-label="On this service page">
      <a href="#scope">Scope</a><a href="#responsibilities">Responsibilities</a><a href="#workflow">Workflow</a><a href="#examples">Use cases</a><a href="#faq">FAQ</a>
    </nav>

    <section className="ip-wrap ip-fit" id="scope">
      <div><p className="ip-kicker">Where we can help</p><h2>Where this support helps</h2><p className="ip-audience">{s.audience.join(' ')}</p></div>
      <div><p className="ip-intro">{s.problem}</p><p>{playbook.benefit}</p></div>
    </section>

    <section className="ip-scope" id="responsibilities"><div className="ip-wrap">
      <div className="ip-section-heading"><h2>What you can delegate</h2></div>
      <div className="ip-scope-grid">
        <article><h3>Responsibilities</h3><Items items={s.work}/></article>
        <article><h3>What you receive</h3><p>{playbook.output}</p><Items items={s.outputs}/></article>
      </div>
      <details className="ip-inputs" open><summary>What to prepare</summary><p>{playbook.starter}</p><Items items={s.inputs}/></details>
    </div></section>

    <section className="ip-wrap ip-workflow" id="workflow">
      <div className="ip-section-heading"><h2>How the work runs</h2></div>
      <ol className="ip-workflow-grid">
        {playbook.workflow.map((step,i)=><li key={step}><span className="ip-workflow-icon"><WorkflowIcon index={i}/></span><h3>{steps[i]}</h3><p>{step}</p></li>)}
      </ol>
    </section>

    <section className="ip-wrap ip-quality" id="quality">
      <div className="ip-sticky-title"><h2>Quality and decision boundaries</h2><p>Your standards and a named reviewer keep the work easy to inspect.</p><a className="ip-text-link" href="/contact-us">Plan your support ↗</a></div>
      <div className="ip-quality-content"><article><h3>Quality checks</h3><Items items={s.controls}/></article><article><h3>Decisions stay with you</h3><Items items={s.boundaries}/></article></div>
    </section>

    <section className="ip-scenarios" id="examples"><div className="ip-wrap">
      <h2>Practical use cases</h2>
      <div className="ip-scenario-grid">{scenarios.map(x=><article key={x}><p>{x}</p></article>)}</div>
    </div></section>

    {s.extra?.map(x=><section className="ip-wrap ip-extra" key={x.title}><h2>{x.title}</h2><Items items={x.items}/></section>)}
    <section className="ip-wrap ip-extra oa-example">
      {brief&&<div><h2>A working example</h2><p>{brief.example}</p><h3>What your team receives</h3><p>{brief.output}</p></div>}
      <div>{brief?<h3 data-service-review="">{review.heading}</h3>:<h2 data-service-review="">{review.heading}</h2>}<p>{review.example}</p></div>
    </section>

    <section className="ip-wrap ip-faq oa-faq" id="faq">
      <div><h2>Frequently asked questions</h2><p>Agree on access, responsibilities and approvals before work begins.</p></div>
      <div>{faqs.map(x=><details key={x.question}><summary>{x.question}</summary><p>{x.answer}</p></details>)}<details data-service-review-faq=""><summary>{review.question}</summary><p>{review.answer}</p></details></div>
    </section>

    <section className="ip-wrap ip-related">
      <div className="ip-section-heading"><h2>Related services</h2></div>
      <div className="ip-related-grid">{related.map(x=><a href={'/services/'+x.slug} key={x.slug}><div><img src={x.image} style={{objectPosition:x.position}} alt={x.alt} width="900" height="600" loading="lazy"/></div><h3>{x.title}</h3><p>{x.description}</p><span>Explore service ↗</span></a>)}</div>
    </section>

    <section className="ip-closing" data-scoping-example="true"><div className="ip-wrap">
      <div><h2>Plan your {photo.title.toLowerCase()} scope</h2><p>Bring a recurring task and the result your team needs. We can discuss responsibilities, timing and who will review the work.</p></div>
      <Button>{cta}</Button>
    </div></section>
  </div>;
}
export function ContactExperience({children}:{children:ReactNode}){return <div className={'ip-page ip-contact ip-'+d.theme}><InnerMotion/><section className="ip-wrap ip-contact-grid" aria-labelledby="contact-title"><aside><div className="ip-contact-top"><p className="ip-kicker">Let’s talk</p><h1 id="contact-title">{c.contact}</h1><p className="ip-lead">{c.intro}</p></div><div className="ip-contact-note"><p className="ip-kicker">A useful first conversation</p><h2>Start with the work.<br/>We’ll take it from there.</h2><p>No polished brief needed. A few practical details help us understand the role, the skills, and the support that would make your day easier.</p><Items items={c.prepare}/><p className="ip-no-pressure">A free consultation. A clear starting point.</p></div></aside><div className="ip-form-panel" id="consultation-form"><p className="ip-kicker">Tell us what you need</p><h2>Book a free consultation</h2><p className="ip-form-intro">Share your details below. After your request is accepted, you can choose a time to talk.</p>{children}<p className="ip-privacy-note">Your details are used to respond to your request. <a href="/privacy">Privacy Policy</a></p></div></section><Team/><InnerReviews/><section className="ip-wrap ip-next"><div><p className="ip-kicker">What happens next</p><h2>A thoughtful start,<br/>a clearer way forward.</h2></div><div><article><h3>Talk through the work</h3><p>We discuss your priorities, tools, working hours, and the tasks that need a dependable owner.</p></article><article><h3>Shape the right role</h3><p>Agree on responsibilities, review points, and the decisions that stay with your team before adding capacity.</p></article><article><h3>Begin with a clear handoff</h3><p>Plan onboarding around a focused workflow, useful instructions, and regular feedback from your manager.</p></article></div></section><section className="ip-wrap ip-faq"><div><p className="ip-kicker">A few common questions</p><h2>Come with questions.<br/>Leave with a direction.</h2></div><div><details><summary>Do I need a complete job description?</summary><p>No. Tell us what takes time, where work gets stuck, and what a useful outcome would look like. We can work through the role together.</p></details><details><summary>Can we start with a single service?</summary><p>Yes. A focused first workflow helps establish expectations and a manageable review rhythm before you consider additional responsibilities.</p></details><details><summary>What should I include in the form?</summary><p>Describe the work, systems, team size, and desired timing. Please keep credentials, private customer records, and sensitive personal information out of the form.</p></details><details><summary>Who makes the final decisions?</summary><p>Your organization keeps business approvals, account ownership, and any licensed or regulated decisions. Your assistant works within the responsibilities you approve.</p></details></div></section></div>}
