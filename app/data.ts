export const site = {
  "domain": "OutsourcedAssistants.com",
  "url": "https://outsourcedassistants.com",
  "slug": "outsourcedassistants",
  "brand": "Outsourced Assistants",
  "primary": "outsourced assistants",
  "audience": "busy teams hiring Filipino assistants for admin, support, and operations",
  "angle": "assistant roles, SOPs, onboarding, staffing details, and weekly scorecards",
  "style": "Assistant concierge",
  "dark": "#282006",
  "color": "#eab308",
  "accent": "#9333ea",
  "heroImage": "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80",
  "serviceImage": "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
  "alt": "virtual assistant organizing calendar and messages",
  "badge": "Assistant team"
} as const;
export const services = [
  { slug: "executive-calendar-management", title: "Executive Calendar Management", desc: "Filipino assistant specialists can handle executive calendar management with documented workflows, approval limits, and owner review." },
  { slug: "inbox-triage", title: "Inbox Triage", desc: "Filipino assistant specialists can handle inbox triage with documented workflows, approval limits, and owner review." },
  { slug: "travel-planning-support", title: "Travel Planning Support", desc: "Filipino assistant specialists can handle travel planning support with documented workflows, approval limits, and owner review." },
  { slug: "meeting-preparation", title: "Meeting Preparation", desc: "Filipino assistant specialists can handle meeting preparation with documented workflows, approval limits, and owner review." },
  { slug: "crm-administration", title: "CRM Administration", desc: "Filipino assistant specialists can handle crm administration with documented workflows, approval limits, and owner review." },
  { slug: "research-assistance", title: "Research Assistance", desc: "Filipino assistant specialists can handle research assistance with documented workflows, approval limits, and owner review." },
  { slug: "document-formatting", title: "Document Formatting", desc: "Filipino assistant specialists can handle document formatting with documented workflows, approval limits, and owner review." },
  { slug: "project-coordination", title: "Project Coordination", desc: "Filipino assistant specialists can handle project coordination with documented workflows, approval limits, and owner review." },
  { slug: "expense-administration", title: "Expense Administration", desc: "Filipino assistant specialists can handle expense administration with documented workflows, approval limits, and owner review." },
  { slug: "recruitment-scheduling", title: "Recruitment Scheduling", desc: "Filipino assistant specialists can handle recruitment scheduling with documented workflows, approval limits, and owner review." },
  { slug: "customer-follow-up", title: "Customer Follow-Up", desc: "Filipino assistant specialists can handle customer follow-up with documented workflows, approval limits, and owner review." },
  { slug: "operations-reporting", title: "Operations Reporting", desc: "Filipino assistant specialists can handle operations reporting with documented workflows, approval limits, and owner review." },
  { slug: "hr-administrative-support-virtual-assistant", title: "HR Administration Support", desc: "Keep approved employee onboarding and recurring HR requests in a current record with named owners, dates, and review steps." },
  { slug: "website-content-updates", title: "Website Content Update Support", desc: "Prepare and verify routine website updates in your content management system using an approved request, preview, and publishing handoff." },
  { slug: "academic-literature-search-support", title: "Academic Literature Search Support", desc: "Prepare a reproducible search log, verified references, and publication summaries that keep methods, findings, and limitations traceable." },
  { slug: "workflow-automation-assistant", title: "Workflow Automation Support", desc: "Map a recurring workflow, prepare a limited automation under your approved tool rules, and give the owner a test and maintenance handoff." },
  { slug: "virtual-assistant-bookkeeping-services", title: "Virtual Assistant Bookkeeping Support", desc: "Keep approved invoice, payment follow-up, and bookkeeping prep tasks organized for your finance reviewer." },
  { slug: "event-planning-assistance", title: "Virtual Event Planning Assistance", desc: "Coordinate event timelines, vendor and attendee follow-ups, and the approved run of show so your organizer can see what is ready." },
] as const;
export const serviceDetails = {
  'operations-support': {
    tasks: ['Update project trackers from team notes', 'Follow up on routine vendor or task deadlines', 'Keep approved SOPs and checklists current'],
    controls: ['Name an owner for exceptions', 'Review overdue items each week', 'Keep approvals outside the assistant lane'],
    firstWeek: ['Share one tracker and its rules', 'Run two sample updates', 'Check what was completed, missed, or blocked'],
  },
  'customer-support': {
    tasks: ['Sort new tickets by topic and urgency', 'Reply with approved examples', 'Leave a clear note before escalating a case'],
    controls: ['Set refund and goodwill limits', 'Review a sample of replies', 'Route security or account concerns to an owner'],
    firstWeek: ['Load the reply library', 'Practice on closed tickets', 'Review live replies before widening access'],
  },
  'admin-support': {
    tasks: ['Prepare calendars and meeting notes', 'Format documents from approved templates', 'Update routine records and task lists'],
    controls: ['Keep sensitive approvals with your team', 'Use separate tool permissions', 'Check completed work against examples'],
    firstWeek: ['Choose one daily queue', 'Share examples and naming rules', 'Review the first five completed tasks'],
  },
  'reporting-and-qa': {
    tasks: ['Assemble weekly activity summaries', 'Check a sample against written rules', 'Record errors, owners, and due dates'],
    controls: ['Define what counts as an error', 'Keep final judgment with a manager', 'Review recurring misses, not just totals'],
    firstWeek: ['Agree on the report fields', 'Score one old sample together', 'Compare the first report with source records'],
  },
} as const;
type BlogSummary = { slug: string; title: string; excerpt: string; minutes: number };
type EditorialBlogPost = BlogSummary & { published: string; updated: string; image: string; body: string[]; sources: { name: string; url: string }[] };
export const blogPosts: (BlogSummary | EditorialBlogPost)[] = [
  {
    "slug": "administrative-support",
    "title": "Administrative Support",
    "excerpt": "Explore administrative support with practical steps, examples, and checks for deciding how to apply it to your workflow.",
    "minutes": 8,
    "published": "2026-12-29",
    "updated": "2026-12-29",
    "image": "/sheet-2026-12-29/administrative-support.webp",
    "body": [
      "Administrative support is the day-to-day help that keeps a team on track. It covers the small tasks that fill an office day. Think of email, files, calls, and the staff calendar.",
      "A person in this role helps the whole team do its best work. Many firms call this role an administrative assistant or a virtual assistant. Some call it a desk lead.",
      "## Overview of administrative support roles",
      "This work covers the routine tasks that keep an office in order. The Bureau of Labor Statistics (BLS) says these workers keep files, dates, and records neat. They do this work in nearly every kind of firm.",
      "Some workers sit at a front desk and greet guests. Others work from home and help a team online. They may plan trips, draft notes, or sort the mail.",
      "This role helps the whole team stay calm. When one person tracks the small stuff, the rest of the team can focus on its own work. That is why so many small firms hire for this role.",
      "A good match is a person who likes order. You do not need to be loud or pushy. You just need to care about the small details and keep your word.",
      "The role may look calm at first. The work still asks you to juggle a few tasks at once.",
      "A short list can guide each day. Mark what is done and what still needs a hand.",
      "## Entry-level administrative assistant job descriptions",
      "Entry-level job posts tend to list the same core tasks. You may answer phones, greet guests, and keep files neat. Many posts also ask for data entry and date help.",
      "These sample roles cover three locations from a saved search on December 8, 2026. We do not have verified pay rates for these three postings.",
      "| Location | Sample listing | Typical duties | National BLS median wage, May 2025 |\n| --- | --- | --- | --- |\n| Austin, TX | Entry-Level Administrative Assistant (Glassdoor) | Scheduling, email, filing, data entry | $23.23 per hour |\n| North Carolina | Administrative Assistant (ZipRecruiter) | Phone support, records, supply orders | $23.23 per hour |\n| Tucson, AZ | Admin Assistant I (ZipRecruiter) | Front desk, documents, calendar help | $23.23 per hour |",
      "The Bureau of Labor Statistics reports a national median wage of $23.23 per hour for secretaries and administrative assistants in May 2025. That figure covers all workers in the occupation across the country. It is not an entry-level rate, a local rate, or an offer from these firms.",
      "Pay and tasks can shift by city and by line of work. Read the full post before you apply. Ask what fills most of the day.",
      "A good post will name the tools you will use. It should also state who you report to and when work is due. If a post leaves those out, plan to ask in the first call.",
      "Some roles focus on people. They need a warm voice and a calm reply on a busy phone. Other roles focus on files, dates, and spreadsheets.",
      "## Skills and qualifications required",
      "Most entry-level roles do not need a four-year degree. The BLS lists a high school level as the usual path. New hires often learn the job on site in a few weeks.",
      "You need to feel at home with a PC. That means email, spreadsheets, and shared files. You should be able to type and save your work.",
      "Clear writing helps in each task. You may write a short note to a guest or a recap for your boss. Short, plain notes work best.",
      "Being neat and on time is a big part of the job. Keep files in the right place and track due dates. If you are late or unsure, say so right away.",
      "A firm may also look for a calm phone voice and good judgment. You must know when to ask for help. That is a skill, not a weakness.",
      "Remote roles may add a few tools. You might use video calls, shared drives, and a team chat app. Good habits stay the same at home.",
      "Privacy matters each day. You may see names, pay, or health notes. Follow the firm rules and keep that data safe.",
      "## Role of administrative support in business efficiency",
      "Good administrative support helps a firm run with less stress. When dates and files stay in order, work does not pile up. Small delays fade, and key tasks finish on time.",
      "It also saves cash in small ways. A neat office needs fewer last-minute fixes and less late work. A virtual assistant can run routine tasks while the owner seeks new work.",
      "A handoff is when one person gives a task to the next. The task should come with clear notes and a due date. That way the next person knows what done looks like.",
      "If you want help with trips and bookings, you can read about [travel planning support](https://outsourcedassistants.com/services/travel-planning-support). That kind of handoff keeps routine work with the support team. It lets the firm stay set on its main goals.",
      "Try one small handoff first. Share three sample tasks and show what done looks like. Then check the work each day for a week.",
      "When the first task runs well, add the next one. If you pile on too much at once, no one can tell what went wrong. Slow steps lead to a smooth routine.",
      "## Career paths and growth opportunities",
      "This role is a strong place to start. You learn how an office works from the ground up. With time, you may move toward a lead or boss post.",
      "Some workers pick one focus as they grow. They may focus on travel, events, or basic bookkeeping help. Law and health firms may need more time to learn their own terms and rules.",
      "A worker may also build deeper skills in the same role. Learning new software or a new bookkeeping task can open doors. Ask your boss what skills matter most for the team.",
      "The job market is a mixed picture. The BLS expects all jobs in this field to fall 2 percent from 2025 to 2035. Even so, it expects about 314,400 openings each year on average.",
      "The BLS says those openings will come from the need to replace workers who leave or retire. That means new folks still have a way in. Skills and a good record can help you stand out.",
      "You do not need to know it all on day one. Ask good questions and write down the answers.",
      "Keep a note of what you learn each month. Small wins add up over a year.",
      "The work also teaches skills that travel well. A neat schedule, a clear note, and a calm call can help in any role. They can also help you learn a new field.",
      "## References",
      "- U.S. Bureau of Labor Statistics. Secretaries and Administrative Assistants. Occupational Outlook Handbook. https://www.bls.gov/ooh/office-and-administrative-support/secretaries-and-administrative-assistants.htm\n- Glassdoor. Entry level administrative assistant jobs in Austin, TX. https://www.glassdoor.com/Job/austin-entry-level-administrative-assistant-jobs-SRCH_IL.0,6_IC1139761_KO7,43.htm\n- ZipRecruiter. Administrative Assistant Positions Jobs in North Carolina. https://www.ziprecruiter.com/Jobs/Administrative-Assistant-Positions/--in-North-Carolina\n- ZipRecruiter. Admin Assistant I Jobs in Tucson, AZ. https://www.ziprecruiter.com/Jobs/Admin-Assistant-I/-in-Tucson,AZ"
    ],
    "sources": [
      {
        "name": "U.S. Bureau of Labor Statistics. Secretaries and Administrative Assistants",
        "url": "https://www.bls.gov/ooh/office-and-administrative-support/secretaries-and-administrative-assistants.htm"
      },
      {
        "name": "Glassdoor. Entry level administrative assistant jobs in Austin, TX",
        "url": "https://www.glassdoor.com/Job/austin-entry-level-administrative-assistant-jobs-SRCH_IL.0,6_IC1139761_KO7,43.htm"
      },
      {
        "name": "ZipRecruiter. Administrative Assistant Positions Jobs in North Carolina",
        "url": "https://www.ziprecruiter.com/Jobs/Administrative-Assistant-Positions/--in-North-Carolina"
      },
      {
        "name": "ZipRecruiter. Admin Assistant I Jobs in Tucson, AZ",
        "url": "https://www.ziprecruiter.com/Jobs/Admin-Assistant-I/-in-Tucson,AZ"
      }
    ]
  },
  {
    "slug": "outsource-virtual-assistant-philippines",
    "title": "Outsource Virtual Assistant Philippines: A Secure Hiring Guide",
    "excerpt": "Use national data as context, then check the person, connection, work sample, access plan, and first-week review before you hire. The individual check matters more than a broad country claim.",
    "minutes": 12
  },
  {
    "slug": "filipino-virtual-assistant-calendar-management",
    "title": "Filipino Virtual Assistant Calendar Management: A Practical Scope",
    "excerpt": "Build a calendar support role around rules, examples, approval limits, and a weekly review so meetings stay organized without giving away final judgment.",
    "minutes": 9
  }
];
export const blogPostsNewestFirst = blogPosts;

export const blogFallbacks = {
  "filipino-virtual-assistant-calendar-management": {
    "answer": "Calendar work is easier to review when the assistant follows written rules for meeting types, available times, guests, and reminders. The owner still decides priorities, handles unusual requests, and approves any change that affects a commitment.",
    "sectionTitle": "Set the calendar lane before it grows",
    "items": [
      "List meeting types the assistant may prepare",
      "Give examples for time zones, buffers, and invitees",
      "Name the owner for priority conflicts and sensitive requests",
      "Review a small sample before adding more calendars"
    ],
    "questionTitle": "Check the handoff each week",
    "questions": [
      "Can the assistant identify which requests need approval?",
      "Does each calendar have an owner and a current time-zone rule?",
      "Are private meeting details limited to the people who need them?",
      "What should happen when a request conflicts with an existing commitment?"
    ],
    "updated": "2026-08-25",
    "relatedService": {
      "href": "/services/executive-calendar-management",
      "label": "review executive calendar management support",
      "summary": "If calendar preparation is now a recurring lane, you can"
    }
  },
  "filipino-assistant-client-onboarding-checklist": {
    "answer": "Client onboarding is safer when the assistant collects facts and confirms next steps, while the service owner approves scope and commitments.",
    "sectionTitle": "Checklist for the first handoff",
    "items": [
      "Record the client contact and preferred channel",
      "List the service request and its source",
      "Confirm the internal owner and response window",
      "Mark missing information and do not guess"
    ],
    "questionTitle": "Review before work begins",
    "questions": [
      "Which details are approved to collect?",
      "Who approves a change in scope?",
      "Where should private documents be stored?",
      "What makes the onboarding record complete?"
    ]
  },
  "virtual-assistant-email-response-library": {
    "answer": "A response library should reduce repeated drafting without turning every message into a canned reply. Keep examples current and require review when a message creates a commitment.",
    "sectionTitle": "Build useful examples",
    "items": [
      "Group examples by request type",
      "Show the facts the writer must confirm",
      "Mark language that needs owner approval",
      "Retire examples after a policy change"
    ],
    "questionTitle": "Test the library",
    "questions": [
      "Can the assistant find the right example quickly?",
      "Does each example show when to escalate?",
      "Are confidential details excluded?",
      "Who reviews outdated replies?"
    ]
  },
  "remote-assistant-document-request-tracker": {
    "answer": "A document tracker is useful when every request has one owner, one due date, and one source of truth. It should make missing evidence visible without copying sensitive files into a second system.",
    "sectionTitle": "Fields worth tracking",
    "items": [
      "Document name and business purpose",
      "Requester, owner, and due date",
      "Secure source link and access note",
      "Status, blocker, and next follow-up"
    ],
    "questionTitle": "Check the tracker",
    "questions": [
      "Can another teammate see what is still missing?",
      "Does the link use the approved storage location?",
      "Are overdue requests escalated?",
      "Who closes the request?"
    ]
  },
  "filipino-assistant-meeting-follow-up-guide": {
    "answer": "Meeting follow-up works when notes separate decisions, assigned actions, and unresolved questions. The assistant can record and circulate the outcome, but attendees should confirm commitments and priorities.",
    "sectionTitle": "Turn notes into action",
    "items": [
      "Capture the decision in plain language",
      "Name one owner for each action",
      "Add a due date or state why none exists",
      "Link the source notes and flag uncertainty"
    ],
    "questionTitle": "Review the follow-up",
    "questions": [
      "Did the owner confirm the action?",
      "Are open questions assigned?",
      "Were sensitive notes shared narrowly?",
      "What must be revisited at the next meeting?"
    ]
  },
  "virtual-assistant-help-desk-triage": {
    "answer": "Help desk triage should sort requests consistently before a specialist investigates them. The assistant needs category definitions, urgency examples, and a stop rule for access, security, or safety concerns.",
    "sectionTitle": "Define the triage lane",
    "items": [
      "Capture the requester and affected system",
      "Apply a category and urgency label",
      "Check for required screenshots or error text",
      "Escalate security and access issues immediately"
    ],
    "questionTitle": "Audit the queue",
    "questions": [
      "Are urgent requests visible to the right owner?",
      "Can the category be chosen from an example?",
      "Are duplicate requests linked?",
      "Which issues must never be answered from a template?"
    ]
  },
  "assistant-purchase-request-checklist": {
    "answer": "An assistant can prepare a purchase request by collecting facts and routing it. Approval, vendor selection exceptions, and payment should remain with the named budget owner.",
    "sectionTitle": "Prepare a complete request",
    "items": [
      "Describe the item and business need",
      "Record quantity, requested date, and source",
      "Identify the budget owner",
      "Mark alternatives or missing information"
    ],
    "questionTitle": "Keep approval clear",
    "questions": [
      "Who can approve this category?",
      "Is the request inside an existing policy?",
      "What evidence supports the need?",
      "Where is payment confirmation recorded?"
    ]
  },
  "virtual-assistant-calendar-preparation-rules": {
    "answer": "Calendar preparation is more than finding an open slot. An assistant should check purpose, attendees, time zones, buffers, and privacy before presenting options to the owner.",
    "sectionTitle": "Prepare before proposing",
    "items": [
      "Read the meeting purpose and required attendees",
      "Check time zones and travel or focus buffers",
      "Use the approved title and location format",
      "Flag conflicts instead of silently forcing a change"
    ],
    "questionTitle": "Review calendar quality",
    "questions": [
      "Did the option preserve protected time?",
      "Were private details kept out of the title?",
      "Who approves a priority conflict?",
      "Are changes recorded for the owner?"
    ]
  },
  "remote-assistant-contact-database-cleanup": {
    "answer": "Contact cleanup should improve records without inventing missing facts. Use a defined source hierarchy, duplicate rule, and review sample so updates remain traceable.",
    "sectionTitle": "Clean records carefully",
    "items": [
      "Export or view the approved source set",
      "Normalize one field at a time",
      "Merge only with a documented duplicate rule",
      "Log uncertain records for owner review"
    ],
    "questionTitle": "Check the result",
    "questions": [
      "Can each change be tied to a source?",
      "Were shared or private fields handled correctly?",
      "How are possible duplicates held?",
      "Who approves deletion or merging?"
    ]
  },
  "filipino-assistant-client-portal-maintenance": {
    "answer": "Portal maintenance should cover predictable organization tasks, not broad administration. Define which pages, files, and permissions the assistant may update before access is granted.",
    "sectionTitle": "Set a narrow maintenance scope",
    "items": [
      "List allowed page and file changes",
      "Use naming and archive conventions",
      "Keep permission changes with an owner",
      "Record completed changes and exceptions"
    ],
    "questionTitle": "Review portal safety",
    "questions": [
      "Is each permission necessary?",
      "Can an owner reverse the change?",
      "Are client-visible edits reviewed?",
      "Where are portal issues escalated?"
    ]
  },
  "virtual-assistant-renewal-reminder-process": {
    "answer": "Renewal reminders are an administrative support lane: track dates, send approved notices, and surface decisions early. The assistant should not interpret terms or commit the business to a renewal.",
    "sectionTitle": "Track the renewal window",
    "items": [
      "Record the contract and renewal date",
      "Calculate the internal review date",
      "Use approved reminder language",
      "Route objections and term questions to the owner"
    ],
    "questionTitle": "Check before sending",
    "questions": [
      "Is the date confirmed from the source contract?",
      "Who owns the renewal decision?",
      "What notice window applies?",
      "Are reminders logged without exposing private terms?"
    ]
  },
  "assistant-inventory-records-workflow": {
    "answer": "Inventory records become dependable when updates cite a source and exceptions are reconciled. An assistant can maintain the record while an owner decides about write-offs, replacements, or policy exceptions.",
    "sectionTitle": "Make each update auditable",
    "items": [
      "Record item identity and unit of measure",
      "Cite the count or transaction source",
      "Flag damaged, missing, or unclear items",
      "Reconcile differences with a named owner"
    ],
    "questionTitle": "Review inventory work",
    "questions": [
      "Is the count date visible?",
      "Can another person reproduce the update?",
      "Are exceptions separated from normal changes?",
      "Who approves adjustments?"
    ]
  },
  "virtual-assistant-event-registration-support": {
    "answer": "Event registration support should make attendee records complete and confirmations reliable while protecting personal information and routing special requests to the event owner.",
    "sectionTitle": "Support registration safely",
    "items": [
      "Use only approved registration fields",
      "Check confirmation details against the source",
      "Record dietary or access requests privately",
      "Escalate refunds, transfers, and exceptions"
    ],
    "questionTitle": "Check the attendee list",
    "questions": [
      "Are duplicates resolved safely?",
      "Who can change attendance status?",
      "Are confirmation messages approved?",
      "Where are sensitive requests routed?"
    ]
  },
  "remote-assistant-internal-newsletter-support": {
    "answer": "Newsletter support can gather approved updates, format them, and check links. The editor remains responsible for claims, emphasis, and the final send.",
    "sectionTitle": "Create a clean editorial handoff",
    "items": [
      "Collect updates with an owner and source",
      "Check names, links, and dates",
      "Separate confirmed copy from suggestions",
      "Prepare a review version before distribution"
    ],
    "questionTitle": "Review before publication",
    "questions": [
      "Is every factual claim sourced?",
      "Did the owner approve sensitive updates?",
      "Are links and unsubscribe controls intact?",
      "Who gives final editorial approval?"
    ]
  },
  "filipino-assistant-customer-feedback-log": {
    "answer": "A feedback log is most useful when it preserves the customer’s words, records context, and separates a recurring pattern from a single comment. It should support decisions, not replace them.",
    "sectionTitle": "Record feedback with context",
    "items": [
      "Capture date, channel, and customer context",
      "Quote only what is necessary",
      "Tag theme and urgency consistently",
      "Link the owner’s response or next decision"
    ],
    "questionTitle": "Use the log well",
    "questions": [
      "Can the theme be traced to examples?",
      "Are private details limited?",
      "Who decides whether a pattern needs action?",
      "When is stale feedback archived?"
    ]
  },
  "virtual-assistant-contract-admin-checklist": {
    "answer": "Contract administration means keeping documents and dates moving through the right owners. It does not mean interpreting legal language or approving a business obligation.",
    "sectionTitle": "Track administrative facts",
    "items": [
      "Record document version and parties",
      "Mark signature and renewal status",
      "Route missing fields to the responsible owner",
      "Store files in the approved location"
    ],
    "questionTitle": "Protect the boundary",
    "questions": [
      "Who can interpret a clause?",
      "Are drafts clearly separated from executed copies?",
      "Who approves a change?",
      "How is the final record confirmed?"
    ]
  },
  "assistant-team-directory-maintenance": {
    "answer": "A team directory needs a clear source owner and a simple change path. Regular verification is better than asking an assistant to guess when a title, contact method, or reporting line is unclear.",
    "sectionTitle": "Maintain the directory",
    "items": [
      "Define the authoritative source",
      "Process approved change requests",
      "Check names and contact details",
      "Flag sensitive fields for restricted access"
    ],
    "questionTitle": "Verify before publishing",
    "questions": [
      "Who confirms a role change?",
      "Which fields are public internally?",
      "How are departed people archived?",
      "When is the next verification sample?"
    ]
  },
  "virtual-assistant-shipping-status-follow-up": {
    "answer": "Shipping follow-up should rely on carrier evidence and an approved customer message. The assistant can find status and escalate exceptions, but should not promise a delivery outcome.",
    "sectionTitle": "Follow up from evidence",
    "items": [
      "Record order and tracking references",
      "Check the carrier’s current status",
      "Use an approved update template",
      "Escalate delays, damage, and address changes"
    ],
    "questionTitle": "Review exception handling",
    "questions": [
      "Was the status checked recently?",
      "Does the message avoid unsupported promises?",
      "Who handles a replacement or refund?",
      "Are repeated delays visible to the owner?"
    ]
  },
  "remote-assistant-training-records-checklist": {
    "answer": "Training records should show what was covered, what evidence was reviewed, and who approved readiness. Attendance alone is not proof that someone can perform the task.",
    "sectionTitle": "Keep records useful",
    "items": [
      "Name the topic and version",
      "Link the example or work sample",
      "Record corrections or questions",
      "Add a review date and approving owner"
    ],
    "questionTitle": "Confirm readiness",
    "questions": [
      "Can the person demonstrate the work?",
      "Is the guidance still current?",
      "Which access waits for approval?",
      "Who records a failed check?"
    ]
  },
  "filipino-assistant-review-request-process": {
    "answer": "A good review request lets the reviewer answer quickly: it states the question, links the source, names the deadline, and says what work can continue without a decision.",
    "sectionTitle": "Write the request clearly",
    "items": [
      "Lead with the decision needed",
      "Add the relevant source link",
      "State the impact and deadline",
      "Offer a safe next step while waiting"
    ],
    "questionTitle": "Improve the handoff",
    "questions": [
      "Can the reviewer answer without searching?",
      "Is the deadline real and visible?",
      "What happens if no answer arrives?",
      "Which requests require a different owner?"
    ]
  },
  "virtual-assistant-office-supplies-tracker": {
    "answer": "A supplies tracker prevents small requests from disappearing. It should show need, quantity, delivery details, and approval status while the purchaser keeps spending authority.",
    "sectionTitle": "Track the request",
    "items": [
      "Name the item and quantity",
      "Record the work need and requested date",
      "Add the approved vendor or source if known",
      "Mark approval, order, and delivery status"
    ],
    "questionTitle": "Keep purchasing controlled",
    "questions": [
      "Who approves the request?",
      "What happens when stock is unavailable?",
      "Are delivery details private?",
      "Who confirms receipt?"
    ]
  },
  "assistant-weekly-capacity-check": {
    "answer": "A weekly capacity check compares real assigned work with available time and upcoming deadlines. It gives a manager an early chance to remove work, change priority, or add support.",
    "sectionTitle": "Use a small capacity view",
    "items": [
      "List recurring and one-off assignments",
      "Estimate remaining effort from current facts",
      "Show blockers and approval waits",
      "Flag next week’s unusual demand"
    ],
    "questionTitle": "Act on the result",
    "questions": [
      "Which task should be paused?",
      "Are estimates based on recent work?",
      "Does a blocker need an owner today?",
      "When should capacity be checked again?"
    ]
  },
  "virtual-assistant-privacy-request-routing": {
    "answer": "Privacy requests need careful routing because the wrong reply or extra copy can increase risk. The assistant should record only the minimum needed and send the case to the designated privacy owner.",
    "sectionTitle": "Route without over-handling",
    "items": [
      "Capture the request date and channel",
      "Follow the approved identity-check step",
      "Store the case in the restricted location",
      "Escalate deadlines, disputes, and uncertainty"
    ],
    "questionTitle": "Review the route",
    "questions": [
      "Who is authorized to answer?",
      "Was identity verified by the approved method?",
      "Are unnecessary personal details excluded?",
      "How is completion recorded?"
    ]
  },
  "outsourced-assistants-planning": {
    "answer": "Start with the work, not a broad job title. List what repeats, which tools the assistant needs, what good work looks like, and who makes the decisions that should stay inside your company.",
    "sectionTitle": "Write these decisions down",
    "items": [
      "The tasks to complete each day or week",
      "The hours and response times the role needs",
      "The systems the assistant may use",
      "The approvals and exceptions that stay with your team"
    ],
    "questionTitle": "Check the role before you recruit",
    "questions": [
      "Can a new person follow the task from the examples?",
      "Is one person named to review the first week?",
      "Are tool permissions smaller than full admin access?",
      "Does the role have enough recurring work to stay useful?"
    ]
  },
  "outsourced-assistants-tasks-to-outsource": {
    "answer": "Begin with work that happens often and already has a good example. Calendar updates, routine follow-up, ticket sorting, and report prep are easier to inspect than a vague request to \"help with everything.\"",
    "sectionTitle": "Good first tasks",
    "items": [
      "Repeat on a clear schedule",
      "Follow an example or checklist",
      "Have a visible finish point",
      "Can be checked before they affect a customer or payment"
    ],
    "questionTitle": "Keep these decisions with your team",
    "questions": [
      "Who approves spending or refunds?",
      "Who handles an angry or unusual customer?",
      "Who changes the process when the old rule no longer works?",
      "Who decides when the assistant gets more access?"
    ]
  },
  "outsourced-assistants-onboarding-checklist": {
    "answer": "The first week should be small enough to inspect. Give the Filipino assistant one work queue, limited access, real examples, and a named reviewer before adding more tasks.",
    "sectionTitle": "First-week checklist",
    "items": [
      "Confirm hours, contacts, and the first work queue",
      "Share approved examples and escalation rules",
      "Grant only the access needed for the first tasks",
      "Review completed work and blockers every day"
    ],
    "questionTitle": "End the week with a useful review",
    "questions": [
      "Which tasks were completed without help?",
      "Where did the instructions leave room for guessing?",
      "Which errors need a better example or rule?",
      "Is the role ready for more work, or does the first queue need another week?"
    ]
  }
} as const;
export const blogDetails = {
  "outsource-virtual-assistant-philippines": {
    "kind": "evidenceGuide",
    "summary": [
      "If you want to outsource a virtual assistant in the Philippines, start with one clear work lane. Check the individual assistant, not a story about the whole country, then open access in small steps after real work has been reviewed.",
      "The Philippines has a real digital-services base, but national figures cannot tell you whether one person has a quiet workspace, a steady connection, or sound security habits. A short paid work sample, a live connection check, and a written access plan will tell you far more."
    ],
    "stats": [
      {
        "value": "67.3%",
        "label": "of people used the internet",
        "note": "Philippines, 2024",
        "source": 1
      },
      {
        "value": "7.14",
        "label": "fixed broadband subscriptions per 100 people",
        "note": "Philippines, 2024",
        "source": 2
      },
      {
        "value": "16.0%",
        "label": "of service exports came from ICT services",
        "note": "Philippines, 2024",
        "source": 3
      }
    ],
    "sections": [
      {
        "id": "read-the-data",
        "title": "Read the country data without overselling it",
        "paragraphs": [
          "World Bank data put internet use in the Philippines at about 67.3% of the population in 2024. That is useful country context, but it does not prove that a candidate can keep a video call stable or work through a local outage.",
          "The same dataset reports 7.14 fixed broadband subscriptions per 100 people in 2024. This is a subscription-density measure, not the share of people with broadband, so ask each candidate to show the connection they will actually use and explain the backup plan.",
          "ICT services made up about 16.0% of Philippine service exports in 2024. That figure shows the country already takes part in cross-border digital work, but it is not a count of assistants and says nothing about one applicant’s skill."
        ]
      },
      {
        "id": "define-the-lane",
        "title": "Define one work lane before you recruit",
        "paragraphs": [
          "A vague request for \"general help\" is hard to hire for and even harder to review. Write down the queue, the tools, the expected finish, the hours that matter, and the decisions that must stay with your team.",
          "Choose work that repeats and leaves a visible trail. A candidate can demonstrate calendar cleanup, inbox sorting, CRM notes, research, or document prep far more clearly than a broad promise to \"take ownership.\""
        ],
        "links": [
          {
            "href": "/services/executive-calendar-management",
            "label": "See the executive calendar management lane"
          },
          {
            "href": "/services/inbox-triage",
            "label": "See the inbox triage lane"
          }
        ]
      },
      {
        "id": "verify-the-person",
        "title": "Verify the person, setup, and backup plan",
        "paragraphs": [
          "Run a short live call from the place where the assistant expects to work. Ask the person to share a screen, open a sample document, and explain what happens if the main connection or power fails.",
          "Do not grade polish alone. Listen for a clear answer about privacy, device updates, backup connectivity, noise, working hours, and when the person would tell you that a task is blocked."
        ]
      },
      {
        "id": "work-sample",
        "title": "Use a small work sample with a clear finish line",
        "paragraphs": [
          "Give every finalist the same small task with safe sample data. Include one normal item, one unclear item, and one item that should be escalated so you can see whether the person follows rules instead of guessing.",
          "Score the result against a simple sheet: accuracy, questions asked, file naming, timing, and escalation. Keep the sample small enough that you can review every part and explain your decision fairly."
        ]
      },
      {
        "id": "safe-access",
        "title": "Open business access in small steps",
        "paragraphs": [
          "NIST’s remote-work guide says that company devices and bring-your-own devices should be secured against expected threats. Decide which device is allowed, create a separate user identity, and give the assistant only the systems needed for the first work queue.",
          "Never send a shared master password in chat. Use your password manager, turn on multi-factor authentication, record who owns each account, and keep approvals for money, account changes, and unusual customer cases with an internal owner."
        ]
      },
      {
        "id": "first-week",
        "title": "Keep the first week small enough to inspect",
        "paragraphs": [
          "Start with one queue and a named reviewer. Check the first few completed items each day, answer questions while they are fresh, and fix the written rule when two people could read it in different ways.",
          "At the end of the week, separate person problems from instruction problems. A missed rule may mean the candidate needs more practice, but it may also mean your example or approval boundary was never clear."
        ],
        "links": [
          {
            "href": "/blog",
            "label": "Use the first-week onboarding checklist"
          }
        ]
      },
      {
        "id": "review-and-exit",
        "title": "Review the role and plan the exit before day one",
        "paragraphs": [
          "Set a review date before work begins. Look at completed work, avoidable errors, blocked items, response to feedback, and whether the queue still matches the role you hired for.",
          "Write the exit steps at the same time as the onboarding steps. Your team should be able to disable the user, close active sessions, move files, change shared secrets, recover business records, and tell the right people without relying on the departing assistant."
        ]
      }
    ],
    "decisionTable": [
      {
        "check": "Role",
        "evidence": "One queue, examples, finish rule, and an internal decision owner",
        "warning": "The brief asks for help with everything"
      },
      {
        "check": "Connection",
        "evidence": "Live test from the work location plus a realistic backup plan",
        "warning": "Only a speed-test image is provided"
      },
      {
        "check": "Work sample",
        "evidence": "Same safe task and score sheet for each finalist",
        "warning": "Selection rests on an interview alone"
      },
      {
        "check": "Access",
        "evidence": "Separate identity, limited permissions, and multi-factor authentication",
        "warning": "Shared logins or full admin access on day one"
      },
      {
        "check": "Review",
        "evidence": "Named reviewer, first-week checks, and a written review date",
        "warning": "Nobody owns feedback or exceptions"
      },
      {
        "check": "Exit",
        "evidence": "Account, session, file, secret, and handoff checklist",
        "warning": "Access removal depends on memory"
      }
    ],
    "chart": {
      "title": "Three 2024 indicators, kept in their own units",
      "methods": "Values come from three World Bank indicators for the Philippines in 2024. The bars use separate scales because percentages and subscriptions per 100 people are different measures; they are shown for context, not combined into a score."
    },
    "graphic": {
      "title": "A six-check hiring path",
      "steps": [
        "Scope one queue",
        "Check the setup",
        "Run a sample",
        "Limit access",
        "Review week one",
        "Close access cleanly"
      ],
      "note": "The path moves from the work itself to the person, then to access and review. Each step creates something your team can inspect before the next one begins."
    },
    "quote": {
      "text": "Many of us know that enabling multi-factor authentication is the single most important thing Americans can do to stay safe online.",
      "attribution": "Jen Easterly, Director of CISA, published October 18, 2022",
      "source": 5
    },
    "banners": [
      {
        "eyebrow": "Start with the work",
        "title": "Turn a loose task list into one role you can test.",
        "body": "Use one queue, one finish rule, and one review owner. This makes the sample fair and the first week easier to inspect.",
        "href": "/contact-us",
        "label": "Map the role"
      },
      {
        "eyebrow": "Protect the first handoff",
        "title": "Set the access rules before an account is opened.",
        "body": "List the tools, permissions, internal approvals, and offboarding owner. Small access is easier to widen than broad access is to repair.",
        "href": "/services",
        "label": "Review assistant work lanes"
      },
      {
        "eyebrow": "Ready for a real brief?",
        "title": "Bring the tasks, schedule, tools, and approval limits.",
        "body": "The staffing intake turns those details into a clear Philippines hiring brief. You keep the final hiring and access decisions.",
        "href": "/contact-us",
        "label": "Start the staffing brief"
      }
    ],
    "sources": [
      {
        "number": 1,
        "name": "World Bank: Individuals using the Internet (% of population), Philippines, 2024",
        "url": "https://api.worldbank.org/v2/country/PHL/indicator/IT.NET.USER.ZS?format=json&date=2024"
      },
      {
        "number": 2,
        "name": "World Bank: Fixed broadband subscriptions (per 100 people), Philippines, 2024",
        "url": "https://api.worldbank.org/v2/country/PHL/indicator/IT.NET.BBND.P2?format=json&date=2024"
      },
      {
        "number": 3,
        "name": "World Bank: ICT service exports (% of service exports, BoP), Philippines, 2024",
        "url": "https://api.worldbank.org/v2/country/PHL/indicator/BX.GSR.CCIS.ZS?format=json&date=2024"
      },
      {
        "number": 4,
        "name": "NIST SP 800-46 Rev. 2: Guide to Enterprise Telework, Remote Access, and BYOD Security, July 2016",
        "url": "https://csrc.nist.gov/pubs/sp/800/46/r2/final"
      },
      {
        "number": 5,
        "name": "CISA: Next Level MFA: FIDO Authentication, October 18, 2022",
        "url": "https://www.cisa.gov/news-events/news/next-level-mfa-fido-authentication"
      }
    ],
    "faqs": [
      {
        "question": "What should I outsource to a virtual assistant in the Philippines first?",
        "answer": "Start with a recurring queue that has safe examples and a clear finish point. Calendar updates, inbox sorting, document prep, and approved CRM updates are easier to test than a broad request for general help."
      },
      {
        "question": "Does country data prove that a Filipino assistant has reliable internet?",
        "answer": "No. Country indicators describe national conditions, not one person’s home or office, so run a live test from the work location and ask the candidate to explain the backup plan."
      },
      {
        "question": "What access should a new assistant receive?",
        "answer": "Create a separate user and open only the tools needed for the first queue. Turn on multi-factor authentication, keep sensitive approvals inside your team, and widen access only after reviewed work shows a need."
      },
      {
        "question": "How should I judge the first week?",
        "answer": "Review a small sample each day and record errors, questions, blocked items, and instruction gaps. End the week by deciding what can continue, what needs a better rule, and what should remain with your team."
      }
    ]
  },
  "outsourced-assistants-provider-questions": {
    "summary": "The safest provider calls are boring in a good way. You ask who manages the person, how quality is checked, what happens when access or customer data is involved, and how fast a bad fit gets fixed.",
    "comparisonRows": [
      {
        "weak": "We have great assistants.",
        "useful": "Who screens them, who checks the first week of work, and who replaces a poor fit?"
      },
      {
        "weak": "They can use any tool.",
        "useful": "Which tools have they used before, and what access limits do you recommend?"
      },
      {
        "weak": "We handle quality.",
        "useful": "Show me the scorecard, the review rhythm, and one example of a missed-task escalation."
      }
    ],
    "callScript": [
      "I want one assistant for recurring admin, support, or operations work. What tasks would you start with, and what would you leave with our team?",
      "Who is responsible for the first 14 days of review: us, your manager, or both?",
      "If the assistant touches inboxes, customer records, CRM notes, or payment-related systems, what access limits should we set first?",
      "What report should we expect each week so we can see output, blockers, and quality issues?"
    ],
    "sourceNotes": [
      "The SBA advises small businesses to compare vendors by scope, cost, references, and contract terms before signing.",
      "CISA recommends least-privilege access, especially when outside users need business systems.",
      "The FTC warns businesses to protect customer data and limit access to what workers need for the job."
    ],
    "sources": [
      {
        "name": "U.S. Small Business Administration vendor guidance",
        "url": "https://www.sba.gov/business-guide/manage-your-business/buy-assets-equipment"
      },
      {
        "name": "CISA least privilege guidance",
        "url": "https://www.cisa.gov/resources-tools/resources/least-privilege"
      },
      {
        "name": "FTC data security guidance for businesses",
        "url": "https://www.ftc.gov/business-guidance/privacy-security/data-security"
      }
    ],
    "faqs": [
      {
        "question": "What should I ask before hiring an outsourced assistant?",
        "answer": "Ask who screens the person, who manages quality, what work is out of scope, how access is handled, and what happens if the first match is wrong."
      },
      {
        "question": "Should the assistant get full tool access on day one?",
        "answer": "No. Start with limited access, sample work, and owner approval rules. Add more access only after the first work is reviewed."
      },
      {
        "question": "How long should the first test run be?",
        "answer": "Set a short review date before work starts. Two weeks gives you time to inspect real work, but the right period depends on the task volume and schedule."
      }
    ]
  }
} as const;
export const staffingOffer = {
  partner: 'our Philippines staffing team',
  promise: 'Get a managed staffing plan for Filipino talent, built around the work you need removed from your plate.',
  fit: [
    'business owners who want reliable Filipino staff without screening alone',
    'teams that want trained support, backup coverage, and a clear manager path',
    'companies that need Filipino talent for admin, operations, customer support, calls, bookkeeping, development, or marketing work',
  ],
  included: [
    'role planning call to turn your task list into a clear staffing scope',
    'candidate matching based on skills, schedule, tools, and communication needs',
    'onboarding guidance for SOPs, scorecards, reporting, and safe tool access',
    'managed support so quality, attendance, and replacement questions do not sit only on the owner',
  ],
  proof: [
    'clear task scope before hiring',
    'weekly reporting rhythm',
    'named accountability and escalation path',
    'simple handoff plan for tools, SOPs, and quality checks',
  ],
} as const;

export const leadQuestions = [
  'What work do you want off your plate first?',
  'Which tools, inboxes, phones, CRMs, or systems will the staff member use?',
  'What hours, time zone, and response time do you need?',
  'Who checks quality during the first two weeks?',
  'What should the staff member never decide without approval?',
] as const;

export const staffingProcess = [
  { step: '1', title: 'Map the role', body: 'We turn messy tasks into one clear role with outcomes, tools, limits, and a first-week checklist.' },
  { step: '2', title: 'Match the person', body: 'Our Philippines staffing team matches Filipino talent to the work, schedule, communication style, and skill level you need.' },
  { step: '3', title: 'Launch with control', body: 'Start with SOPs, sample work, limited access, daily review, and a simple scorecard so quality is easy to see.' },
  { step: '4', title: 'Scale what works', body: 'Once the first tasks are stable, add more work, better reporting, and clearer delegation rules.' },
] as const;

export const staffingFitNote = 'Every Philippines staffing plan depends on the role, schedule, skills, tools, and management needs. Send the details and our team will help you judge the fit.';


type ResearchPost = {
  slug: string; title: string; excerpt: string; body: readonly string[]; published: string; updated?: string;
  statistic: string; statisticSource: string; sources: readonly { title: string; url: string }[];
  related: readonly string[]; faqs: readonly { question: string; answer: string }[];
  nextDecision?: { href: string; label: string; summary: string };
  hero?: string;
  image?: string;
};

// Explicit source metadata for the frozen August 10 Research batch. Keeping
// the binding keyed by slug makes the public date auditable per article.
export const researchPosts: ResearchPost[] = [];
export const researchPostsNewestFirst = researchPosts;
