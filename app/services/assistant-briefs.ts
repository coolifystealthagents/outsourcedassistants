export const assistantBriefs: Record<string, { description: string; example: string; output: string; faq: { question: string; answer: string }; cta: string }> = {
  "executive-calendar-management": {
    "description": "Build a weekly plan that protects focus time, handles stakeholder requests, and makes conflicts easy for an executive to decide.",
    "example": "A board preparation session conflicts with a customer meeting and the executive has an airport transfer that afternoon. The assistant prepares two options with travel buffers, holds the reversible time, and asks the executive to decide which commitment can move.",
    "output": "Send a weekly calendar plan with the meeting purpose, requested participants, protected blocks, conflicts under review, and owners of outstanding confirmations.",
    "faq": {
      "question": "Can an assistant move a board meeting?",
      "answer": "Only within rules the executive has approved. For board, client, or travel conflicts, confirm the required approver and keep the original hold visible until the decision is settled."
    },
    "cta": "Discuss executive calendar support"
  },
  "inbox-triage": {
    "description": "Prioritize incoming messages using approved urgency rules, draft routine replies, and keep open commitments visible in a daily summary.",
    "example": "A supplier asks for an approval while a customer reports an access issue. The assistant separates the commercial decision from the support request, drafts the acknowledgment allowed for the latter, and notes who needs to act before the next update.",
    "output": "A useful daily summary lists urgent requests, drafts waiting for sign-off, unanswered messages beyond agreed thresholds, and the owner and next action for each escalation.",
    "faq": {
      "question": "Can an assistant send replies from my inbox?",
      "answer": "Set permissions by message type. Use drafts when a reply involves a commitment, pricing, sensitive information, or words the account owner has not approved."
    },
    "cta": "Discuss inbox triage and follow-up"
  },
  "travel-planning-support": {
    "description": "Prepare travel options and booking handoffs with policy checks, traveler preferences, and a dated itinerary that can be updated during changes.",
    "example": "An outbound flight lands too close to a meeting once ground travel is included. The assistant records two compliant alternatives and the cost and cancellation terms. The traveler or delegated approver chooses the option before it is booked.",
    "output": "The itinerary lists confirmed bookings, local times, addresses, transfers, contact points, and pending decisions. When plans change, update the itinerary and send the agreed notification.",
    "faq": {
      "question": "Who decides on a trip outside policy?",
      "answer": "Your travel approver handles exceptions and nonrefundable commitments. The assistant supplies the available options, change conditions, and timing."
    },
    "cta": "Review your travel planning process"
  },
  "crm-administration": {
    "description": "Keep approved CRM fields current, make follow-up dates visible, and route uncertain pipeline changes to the right owner.",
    "example": "Two leads use the same company domain but represent different divisions. The assistant links source details, records a possible duplicate, and asks the account owner whether the entries should stay separate. Follow-up dates remain visible until the owner answers.",
    "output": "Return a change log, records with missing next actions, and a pipeline summary that distinguishes routine updates from stage changes awaiting approval.",
    "faq": {
      "question": "Can an assistant move a deal stage?",
      "answer": "Only according to documented rules. Route forecast, qualification, or ownership decisions to the sales owner and preserve the evidence supporting each approved change."
    },
    "cta": "Discuss CRM administration"
  },
  "research-assistance": {
    "description": "Build a usable prospect list from approved sources, documenting fit criteria, verification dates, and gaps before outreach.",
    "example": "A public company directory lists a firm as regional, but the company’s own site shows an international team. The assistant records both sources, checks the exclusion rule, and flags the record for the outreach owner to decide whether it belongs in the list.",
    "output": "Deliver a structured list with company source, fit reason, verification date, duplicate status, and missing fields. The outreach owner approves targeting and contact rules.",
    "faq": {
      "question": "How do we check whether the first list is useful?",
      "answer": "Review a small sample against agreed eligibility rules. Note which records passed, which need evidence, and what should be changed before sourcing more."
    },
    "cta": "Discuss lead research and list handoff"
  },
  "recruitment-scheduling": {
    "description": "Coordinate interview availability and candidate updates while keeping recruiter decisions and applicant tracking history in your existing process.",
    "example": "A panel member drops out before an interview. The assistant checks the candidate’s availability and time zone, asks the recruiter to confirm a substitute or new slot, then sends the approved update and records it in the applicant tracking system.",
    "output": "The recruiter receives the current calendar, candidate confirmation history, panel preparation checklist, and pending scheduling decisions with deadlines.",
    "faq": {
      "question": "Who handles messages about candidate evaluation?",
      "answer": "The recruiter or authorized hiring owner handles evaluation and decision messages. The assistant can use approved templates for scheduling and logistical questions."
    },
    "cta": "Scope interview scheduling support"
  },
  "document-formatting": {
    "description": "Standardize document formatting, make active files easy to find, and record sensitive moves or archival decisions for the owner.",
    "example": "A shared folder has draft and approved copies of a client packet with similar names. The assistant identifies the source, flags ambiguous versions, and applies the agreed naming format only after the owner confirms which copy is current.",
    "output": "Provide a folder map, naming examples, a log of reviewed moves, and a list of permissions or retention questions. Your owner approves access changes and archival rules.",
    "faq": {
      "question": "Can existing files be deleted during cleanup?",
      "answer": "Use the approved archive path and keep an inventory before any cleanup. Deletion and retention decisions remain with your records owner."
    },
    "cta": "Review document and folder support"
  }
};
