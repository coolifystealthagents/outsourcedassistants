type Playbook = {
  benefit: string;
  starter: string;
  output: string;
  workflow: [string, string, string];
  scenarios?: [string, string];
  faq: { question: string; answer: string };
};

export const servicePlaybooks: Record<string, Playbook> = {
  "executive-calendar-management": {
    benefit: "A useful calendar makes preparation time, travel buffers and competing requests visible together. Your executive can review a proposed change with the relevant context before releasing an important commitment.",
    starter: "Share a redacted week of meeting requests, preferred meeting lengths, protected time, time zone rules and the person who can approve exceptions.",
    output: "A weekly calendar view with meeting purposes, confirmed attendees, protected blocks and a separate list of tentative holds, conflicts and decisions due.",
    workflow: ["Triage requests by purpose, priority, participants and deadline.", "Prepare available time options, checking travel and preparation buffers against existing commitments.", "Confirm approved events and review outstanding holds with the executive before the agreed cutoff."],
    scenarios: ["Weekly leadership meetings: reserve preparation blocks, coordinate attendees and flag clashes before invitations are sent.", "A customer meeting overlaps with a board briefing: present alternatives and keep both commitments visible until the executive selects one."],
    faq: { question: "How do you handle meetings across time zones?", answer: "Use the executive’s stated working hours and each participant’s local time. Verify time zones and daylight-saving changes before issuing an invitation, and ask about exceptions." }
  },
  "inbox-triage": {
    benefit: "Separate messages that need a decision from routine requests ready for an approved reply. A referenced follow-up queue makes it easier to see who is responsible for the next response.",
    starter: "Provide a sample inbox with sensitive details removed, urgency labels, approved reply examples, allowed send permissions and the owner for each escalation type.",
    output: "A daily queue of prioritized messages, approved drafts, overdue follow-ups and open decisions, each linked to its original conversation.",
    workflow: ["Sort unread and open conversations using the agreed urgency and message categories.", "Prepare acknowledgments or drafts within granted authority and mark messages that need specialist review.", "Reconcile outstanding threads, assign next owners and send the agreed daily summary."],
    scenarios: ["Shared inbox at the start of a shift: identify messages already assigned to another teammate so customers do not receive duplicate replies.", "A supplier requests a payment commitment: keep the original request and prepare a draft for the authorized owner to review."],
    faq: { question: "Can we define different reply rules for different inboxes?", answer: "Yes. Agree on categories, permissions and escalation owners per inbox, such as support, executive correspondence or supplier requests." }
  },
  "travel-planning-support": {
    benefit: "Comparing routes, transfer times and change conditions in one itinerary helps reviewers judge a trip more easily. The assistant can track confirmed and unresolved reservations as plans change.",
    starter: "Provide traveler constraints, approved budget and travel policy, preferred airports and accommodation criteria. Use your approved system for any identity or payment information.",
    output: "An itinerary and comparison sheet with local times, transfer buffers, booking references, known costs, cancellation conditions and pending approvals.",
    workflow: ["Confirm the traveler, dates, meeting locations and policy constraints before comparing options.", "Research alternatives and record comparable prices, baggage, transfers and change conditions.", "Submit the shortlist for approval, then maintain the dated itinerary and route any change or fee for review."],
    scenarios: ["A multi-city trip: compare connections and ground transfers with local meeting times so the traveler can choose a workable plan.", "A hotel cancellation deadline changes: flag the new deadline and pricing terms before the authorized owner decides."],
    faq: { question: "How do you handle itinerary changes after booking?", answer: "Track the confirmed booking, change terms and dependent transfers or meetings. Present options for the traveler or approver and update the itinerary after the approved decision." }
  },
  "meeting-preparation": {
    benefit: "Bring current materials and the questions requiring a decision into one meeting packet. After the meeting, documented owners and deadlines help the team continue the work.",
    starter: "Share one upcoming meeting, intended decisions, attendee roles, current documents and your approved agenda or minutes template.",
    output: "A versioned agenda and pre-read packet with source links, material gaps, decision prompts and a separate action register for accepted follow-ups.",
    workflow: ["Confirm the meeting objective, participants and decisions needed with the facilitator.", "Collect current source files, assemble the agenda and route unresolved material to its owner.", "Prepare the action record from approved notes and send it for facilitator confirmation."],
    scenarios: ["A monthly review: assemble the latest reports, note missing submissions and flag the decisions that require a named owner.", "A late presenter changes the agenda: record the proposed time change and affected pre-read documents for facilitator approval."],
    faq: { question: "Can the assistant distribute confidential board materials?", answer: "Only through your approved access and distribution process. Confirm the recipient list, document version and sharing authority before sending." }
  },
  "crm-administration": {
    benefit: "Accurate source-linked updates let your sales or operations team distinguish completed CRM housekeeping from records that require a decision. That makes follow-up dates and disputed changes easier to review.",
    starter: "Provide permitted CRM fields, source mapping, duplicate handling rules, a small update queue and the owner responsible for protected fields and consent.",
    output: "A change log with record identifiers and sources, a follow-up queue and a separate list of suspected duplicates, ownership questions and incomplete fields.",
    workflow: ["Review the released records and check field definitions, access and source priority.", "Apply authorized routine changes and capture evidence of the previous and updated values.", "Reconcile completeness, route ambiguous records and return the change report to the CRM owner."],
    scenarios: ["A webinar lead import: check field mapping and duplicate indicators before adding eligible records.", "A contact changes employer: document the evidence and hold the ownership or merge decision for the sales owner."],
    faq: { question: "How are bulk CRM edits controlled?", answer: "Stage a sample of proposed edits, preserve existing values and review the field mapping with the owner before processing the approved batch." }
  },
  "research-assistance": {
    benefit: "A dated source table and clearly separated evidence gaps help the reviewer see which findings support the question and which still need interpretation.",
    starter: "Bring a decision question, accepted sources, date range, inclusion criteria and the expected spreadsheet or briefing format.",
    output: "A source-led table with retrieval dates, links, contextual excerpts, missing fields and separately identified interpretation questions for the reviewer.",
    workflow: ["Agree on the research question, inclusion rules and evidence limits.", "Search approved sources, capture the relevant facts and link each finding to its origin.", "Check duplicates and conflicting evidence, then submit the source table and unanswered questions."],
    scenarios: ["Prospect research: verify eligibility against public company information and hold uncertain records with a recorded reason.", "A market summary: distinguish each source’s date, definition and population before combining data."],
    faq: { question: "Can you organize research for a business decision?", answer: "The assistant can collect, compare and document approved evidence. The decision owner reviews relevance, interpretation and recommendations before acting." }
  },
  "document-formatting": {
    benefit: "Consistent templates and a visible version history make review and distribution easier, especially when several people edit the same document or use the finished file in another system.",
    starter: "Share the approved source, brand or document template, naming rules, export format and any areas where wording must be preserved exactly.",
    output: "The formatted editable file, requested export, change log and any unresolved formatting, version or content questions.",
    workflow: ["Confirm the source version, template and elements requiring author approval.", "Apply approved styles, table formatting, headings and page structure while preserving the source text.", "Check links, pagination and export quality, then return both deliverables and the change record."],
    scenarios: ["A client proposal must use a new template: retain the original, transfer approved content and flag any ambiguous heading or table.", "A document library contains competing versions: prepare the naming and folder inventory for the records owner before moving files."],
    faq: { question: "Can you prepare documents for accessibility review?", answer: "We can apply approved heading structure, table and image-text requirements and flag items for your accessibility or document owner to verify." }
  },
  "project-coordination": {
    benefit: "A dated tracker helps teams review dependencies, overdue tasks and unresolved decisions together, making the next action more visible before a milestone is at risk.",
    starter: "Provide the current project tracker, milestone dates, owner list, status definitions, supplier commitments and the escalation path for scope changes.",
    output: "A current project record with sourced status, due dates, dependency links, decision requests and the action list for the next review.",
    workflow: ["Request updates from named owners using the agreed reporting cadence.", "Reconcile dates and supporting evidence, link dependencies and flag overdue or blocked items.", "Prepare the review list and record approved decisions with the responsible owner and due date."],
    scenarios: ["A vendor delivery is delayed: update downstream tasks and ask the project owner to choose between available options.", "Two workstreams report different completion dates: record both sources and route the discrepancy to the responsible owners."],
    faq: { question: "Can the assistant change the project timeline?", answer: "They can prepare proposed changes and maintain the tracker after approval. Milestone commitments and scope decisions remain with the project owner." }
  },
  "expense-administration": {
    benefit: "Keeping each receipt attached to its expense record and review question helps finance identify incomplete submissions, duplicates and policy exceptions before reimbursement decisions.",
    starter: "Share the expense policy, required fields, a redacted sample receipt, approved system permissions and the finance approver’s escalation criteria.",
    output: "Review-ready expense packets containing receipt references, required fields, held duplicates and a clear list of unresolved policy questions.",
    workflow: ["Collect receipts and compare dates, amounts and required business-purpose fields.", "Prepare complete routine claims and hold missing, potentially duplicate or out-of-policy records.", "Send finance the documented review queue and update the submission status after approval."],
    scenarios: ["A traveler sends receipts from several trips: group them by the approved expense references and flag unclear allocations.", "A receipt lacks a required business purpose: request the missing context and hold the claim for review rather than assuming a category."],
    faq: { question: "Can the assistant approve reimbursements?", answer: "The assistant prepares records and routes exceptions. Reimbursement approval, policy interpretation and payment stay with the authorized finance team." }
  },
  "recruitment-scheduling": {
    benefit: "A current interview calendar and candidate confirmation record help recruiters see who has accepted, what is pending and which interview logistics need action.",
    starter: "Provide released candidate stages, interview duration, interviewer availability, approved message templates and access to the scheduling system.",
    output: "A confirmed interview calendar, invitation history, preparation checklist and a dated queue of scheduling exceptions and recruiter decisions.",
    workflow: ["Check the candidate’s stage, time zone and required interviewer availability.", "Coordinate released slots and send approved invitations, confirmations and reminders.", "Update the applicant tracking record after schedule changes and route evaluation or exception questions to the recruiter."],
    scenarios: ["A panel interview needs several calendars: reserve only released options and request the recruiter’s approval of any substitute.", "A candidate requests an accommodation: share the permitted logistical context privately with the recruiter and follow the approved instructions."],
    faq: { question: "Can an assistant conduct candidate screening?", answer: "Scheduling and approved logistical communication are within scope. Candidate evaluation and hiring decisions remain with the authorized recruiter or hiring manager." }
  },
  "customer-follow-up": {
    benefit: "Linking each follow-up to the customer’s original commitment, preferred channel and current response helps teams manage open promises and avoid unnecessary repeated messages.",
    starter: "Share the released follow-up list, message templates, consent and channel rules, response deadlines and the owner who resolves customer exceptions.",
    output: "A dated contact log with the latest customer response, agreed next action or close reason, owner and unresolved requests.",
    workflow: ["Verify the original commitment, permitted contact channel and current status.", "Send the approved reminder or survey and record the customer's reply accurately.", "Pause or close reminders according to the rules and route open requests to the accountable owner."],
    scenarios: ["An onboarding reminder is due: check whether the customer has already completed the step before sending a message.", "A customer replies with a billing dispute: preserve the original conversation and route it to the authorized billing owner."],
    faq: { question: "How do you prevent repeated outreach after a reply?", answer: "Check the most recent response and attempt limits before each contact. Pause any scheduled reminder when the customer replies or opts out under the approved procedure." }
  },
  "operations-reporting": {
    benefit: "A review packet with stable definitions and traceable source dates helps managers distinguish reported activity from missing inputs, corrections and decisions requiring their interpretation.",
    starter: "Share the reporting period, metric definitions, source owner list, sample report and the accepted process for late or corrected inputs.",
    output: "A dated report with reconciled metrics, source links, missing-input and correction notes, and questions assigned to accountable owners.",
    workflow: ["Confirm the reporting period, definitions and authorized source systems.", "Collect source data, reconcile duplicates and make missing or changed values visible.", "Prepare a versioned report for manager review, recording late changes and unresolved interpretation questions."],
    scenarios: ["Weekly operating review: compare submissions with the period cutoff and show which owners have not yet responded.", "A metric is revised after reporting: preserve the original version and document the change with its source and reviewer."],
    faq: { question: "Can the assistant explain changes in business performance?", answer: "They can prepare comparisons, sources and questions. Business interpretation and decisions about corrective action remain with the responsible manager." }
  },
  "hr-administrative-support-virtual-assistant": {
    benefit: "A dated onboarding checklist helps managers coordinate forms, access, equipment and introductions while keeping employee information within the approved HR systems.",
    starter: "Share your approved onboarding checklist, deadline rules, HR contacts, restricted document location and a redacted sample record.",
    output: "A readiness tracker showing completed and pending steps, responsible owners and restricted exception references for HR review.",
    workflow: ["Confirm each employee’s approved start date and required administrative steps.", "Track authorized requests, reminders and scheduling while keeping documents in restricted systems.", "Provide the HR owner with a dated summary of readiness and incomplete items before the start date."],
    faq: { question: "Can the assistant change employee records or access permissions?", answer: "Only documented routine updates within granted authority. Employment decisions, access approvals and confidential exceptions must be handled by the authorized HR or system owner." }
  },
  "website-content-updates": {
    benefit: "A staged page preview and linked change log help editors review the approved text, images, destinations and responsive behavior together before publication.",
    starter: "Provide the URL inventory, approved copy and assets, CMS permissions, publishing checklist and a named editor to authorize releases.",
    output: "A preview for each changed URL, source request, link and display checks, approval record and post-publication verification.",
    workflow: ["Confirm the requested page, approved content and associated title, media or link changes.", "Prepare the revision in the approved staging system and check desktop and mobile presentation.", "Send the preview for editor approval, record the release and verify the changed URL afterwards."],
    faq: { question: "Will existing URLs and search metadata be preserved?", answer: "Review the requested URL and existing metadata before staging any change. Changes to routes, indexing or search metadata require the publishing owner’s approval." }
  },
  "academic-literature-search-support": {
    benefit: "A reproducible search log and verified citation table make it easier for a researcher to repeat the search, resolve duplicate citations and review the limitations of available evidence.",
    starter: "Provide the research question, approved databases, date range, selected search syntax, inclusion criteria and the required citation format.",
    output: "A repeatable query log, deduplicated citation table, source-linked summaries and the screening questions requiring researcher judgment.",
    workflow: ["Document the approved search terms, databases and criteria for inclusion.", "Run searches, verify identifiers and record original-source details with method and limitation notes.", "Link duplicate versions and refer ambiguous inclusion or interpretation questions to the research lead."],
    faq: { question: "Can literature search support make conclusions for a review?", answer: "The assistant can compile and accurately summarize source material. The authorized researcher determines inclusion, evidence interpretation and final conclusions." }
  },
  "workflow-automation-assistant": {
    benefit: "Testing normal records and failure cases before release helps system owners review how a workflow behaves when required information is missing, duplicated or delayed.",
    starter: "Provide the approved workflow diagram, sample records with sensitive details removed, system permissions, expected outcomes and the release owner.",
    output: "A workflow map, versioned configuration or draft, test results, exception handling notes and rollback or maintenance instructions for the owner.",
    workflow: ["Map the trigger, expected fields, decisions and destination systems from the approved process.", "Prepare the configuration in a test environment and check ordinary, duplicate and incomplete records.", "Document exceptions and proposed recovery steps, then submit the release checklist for system-owner approval."],
    faq: { question: "How do you prevent duplicate tasks during testing?", answer: "Use the owner’s approved record identifier and expected deduplication rule. Test repeated submissions and document the result before any production change." }
  },
  "virtual-assistant-bookkeeping-services": {
    benefit: "Prepared invoices and receipt-linked transaction records give finance reviewers a clearer view of missing information, reported payments and reconciliation questions.",
    starter: "Share your approved accounts procedures, draft invoice examples, required transaction fields, supported systems and finance reviewer’s rules.",
    output: "An invoice register, indexed receipts, prepared transaction list and a dated reconciliation queue with unresolved balances or categorization questions.",
    workflow: ["Collect approved transaction and invoice source information and check required fields.", "Prepare routine records and authorized reminders, keeping draft and reported-payment states separate.", "Reconcile sources with the agreed ledger view and route accounting or payment decisions to finance."],
    faq: { question: "Can bookkeeping support prepare records before month-end?", answer: "Yes, by collecting receipts, indexing sources and preparing the agreed reconciliation questions in time for the finance owner’s review. Final ledger and reporting decisions remain with finance." }
  },
  "event-planning-assistance": {
    benefit: "A run of show with named owners and separate tentative and confirmed statuses helps organizers identify unresolved venue, speaker, supplier and attendee dependencies before the event.",
    starter: "Provide the event brief, important dates, approved attendee messaging, vendor commitments and the organizer who approves schedule or budget changes.",
    output: "A versioned run of show, vendor and attendee checklist, pending decision register and post-event action log.",
    workflow: ["Map event milestones, venue needs, speaker arrangements and owner responsibilities.", "Coordinate authorized confirmations and record outstanding dates and logistics questions.", "Update the run of show after organizer approval and share remaining commitments and follow-ups."],
    faq: { question: "Can an assistant coordinate attendee communications?", answer: "Yes, within the approved distribution list and templates. Changes to event policy, venue commitment, spend or sensitive attendee needs should be approved by the organizer." }
  }
};
