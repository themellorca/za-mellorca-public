---
hub: patterns
record_id: PAT-365
slug: why-sensitive-data-travels-through-unnecessary-channels
title: Why Sensitive Data Travels Through Unnecessary Channels
description: Identity documents and bank letters pass through chat apps, personal phones and forwarded emails before they reach the system that needs them. Each hop leaves a copy nobody manages.
lead: Identity documents and bank letters pass through chat apps, personal phones and forwarded emails before they reach the system that needs them. Each hop leaves a copy nobody manages.
category: Security, Access & Operational Risk
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Security, Access & Operational Risk
pattern_family: Security, Access & Operational Risk
observable_condition: Identity documents, bank letters and similar personal information arrive by chat or personal email, are forwarded between teams and to clients, and end up copied across phones, mailboxes, downloads folders and shared drives.
primary_identification: Undesigned data routes: no defined intake, storage or sharing path exists for each type of sensitive information, so every handoff improvises and leaves an unmanaged copy.
commercial_value_dimensions: Privacy and regulatory risk, reputational trust, governance, continuity and administrative cost
sources:
  - Section 10 Minimality - POPIA | https://popia.co.za/section-10-minimality/
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
  - Learn about data loss prevention | https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp
related:
  - Why Offboarding Is a Security Workflow, Not an HR Checklist | /patterns/why-offboarding-is-a-security-workflow-not-an-hr-checklist/
  - The Pattern Behind Credentials Shared in Chat | /patterns/the-pattern-behind-credentials-shared-in-chat/
  - The Operational Pattern Behind Shadow IT | /patterns/what-shadow-it-reveals-about-unmet-operational-demand/
summary: Identity documents and bank letters pass through chat apps, personal phones and forwarded emails before they reach the system that needs them. Each hop leaves a copy nobody manages.
layout: plain
---
## Observable condition

A Cape Town staffing agency places temporary workers with clients across the Western Cape. To onboard a candidate, the recruiter asks for a copy of their identity document, a bank confirmation letter and proof of address. Candidates send photos by WhatsApp to the recruiter's own phone. The recruiter forwards them to the shared admin mailbox, where an administrator downloads them, renames them and saves them to a shared drive. Payroll then asks for the bank letter again, so it is emailed a second time. When a client asks for proof that a worker is cleared, the recruiter attaches the ID copy to an email to the client's site manager.

By the end of one placement, the same identity document exists on a personal phone, in a chat history, in two mailboxes, in a downloads folder, on the shared drive and in a client's inbox. Nobody intended any of this. Each step was a reasonable way to get the job done.

## Realisation

The realisation is that the exposure is created by the route, not by any one person. Sensitive information travels through whatever channels happen to be available at each handoff, and every channel keeps its own copy. The risk grows with each hop, and most of those hops serve no purpose once the information has reached the system that actually needs it.

South Africa's data protection law points in the same direction. The minimality condition in [section 10 of POPIA](https://popia.co.za/section-10-minimality/) says personal information may only be processed if it is adequate, relevant and not excessive given the purpose. Copies sitting in chat histories and downloads folders do not serve the purpose; they are by-products of the route.

**Realisation prompt:** follow one piece of sensitive information, such as a new employee's bank letter, from the moment it arrives to the moment it is used, and count every place a copy is left behind.

## Identification

This is a pattern of sensitive data travelling through unnecessary channels. The visible symptom is that identity documents, bank details, medical notes or salary information appear in chat apps, personal phones, general mailboxes and local folders. The common assumption is that staff are being careless. The structural cause is that nobody designed the path the information should take from source to destination, so each handoff improvises with the nearest available tool.

It differs from [why people email files that should be shared records](/patterns/why-people-email-files-that-should-be-shared-records/), which is about collaboration and version control on working documents. It also differs from [sensitive fields copied into uncontrolled analyst files](/discovery/sensitive-fields-copied-into-uncontrolled-analyst-files/), which covers data extracted for analysis. This pattern concerns the intake and handoff route itself: how personal information enters the business and moves between people before it settles anywhere.

## Diagnosis

- **No defined intake point.** Information arrives wherever the sender chooses, usually the recruiter's or manager's personal phone or mailbox.
- **Handoffs by forwarding.** Each person passes the information on by forwarding it, which creates another copy rather than moving the original.
- **Repeat requests.** Different teams ask for the same document because they cannot see that it has already been received.
- **Proof by attachment.** When someone outside the business needs confirmation, the whole document is sent instead of a simple statement that the check was done.
- **No clean-up step.** Nothing in the process deletes the copies left in chat, email or downloads once the record is stored.
- **Personal devices in the path.** Business information sits on phones the business does not manage and cannot wipe.

## Commercial impact

The commercial value at stake is financial and reputational risk, governance, resilience and continuity. Every unnecessary copy is a place information can be lost, stolen or sent to the wrong person. A lost phone, a compromised mailbox or a misdirected email can expose many people's identity documents at once, and the business must then work out who was affected.

The legal duty is clear. [Section 19 of POPIA](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires appropriate, reasonable technical and organisational measures to prevent loss of, and unlawful access to, personal information, including identifying foreseeable risks and regularly verifying that safeguards work. Safeguards on the main system mean little if the same information also sits in a dozen places outside it.

Trust is at stake. Candidates, employees and customers who see their documents passed around by chat lose confidence in the business. Clients who receive full ID copies they did not need may question how carefully their own information is handled. There is also an operational cost: repeat requests, renaming and filing consume administrative time that a designed route would remove.

## Common misidentification

The first misreading is that a policy banning chat apps will fix it. If there is no easier approved route, people will keep using the channel that works.

The second is to focus only on the destination system. A well-secured HR or payroll system does not remove the copies created on the way in.

The third is to treat it as a technology purchase alone. Data loss prevention tools help, but they work best once the business has decided which routes are legitimate.

## Possibility

The possibility is a designed path for each type of sensitive information: one intake point, one place it is stored and a defined way for others to see it without receiving a copy. Candidates upload documents through a secure form that lands directly in the record. Payroll reads bank details from the same record instead of asking again. Clients receive a confirmation that checks were done, not the document itself.

Technology can then reinforce the route. Microsoft's overview of [data loss prevention in Microsoft Purview](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp) describes policies that detect sensitive information in email, Teams chats, file storage and devices, and can warn a user or block sharing when it is about to leave an approved location. This is part of the wider work on [security, access and compliance](/topics/security-access-and-compliance/).

## Intervention

List the types of sensitive information the business handles routinely: identity documents, bank details, salary data, medical notes, customer account details. For each, map how it arrives, every person and channel it passes through and where it finally lives.

Design a single route for each type. Provide a secure intake method, store the information once and give the teams who need it access to the record rather than a copy. Replace proof-by-attachment with confirmation statements.

Add a clean-up step to the process so copies left in chat, mailboxes and downloads are removed once the record is stored. Bring personal devices out of the route, or manage them properly if they must stay. Once routes are defined, consider data loss prevention rules that flag sensitive information leaving them. A [digital operations improvement](/services/digital-operations-improvement/) engagement can redesign these routes alongside the workflows they serve.

## Practical next actions

1. Trace one sensitive document from arrival to final use and count the copies created.
2. Choose a single secure intake method for identity and bank documents.
3. Store each document once and give other teams access to the record instead of a copy.
4. Replace sending full documents to clients with a written confirmation that checks were done.
5. Add a clean-up step that removes copies from chat, mailboxes and downloads.
6. Review which personal devices still receive business information and decide how to manage them.

## Common questions

### Is it wrong to receive documents by WhatsApp at all?

The bigger problem is what happens next. If documents arrive by chat, are forwarded several times and are never deleted, copies accumulate outside your control; a designed intake route avoids that.

### Does this only apply to HR information?

No. The same pattern appears with customer account details, medical information, contracts and financial records. Any sensitive information that moves between people can create unnecessary copies.

### Where should we start if every team does it differently?

Start with the information that would cause the most harm if exposed, usually identity documents and bank details. Fix the route for those first and use it as the model for the rest.

## Diagnostic questions

- How many places does a new employee's bank letter end up in before it reaches payroll?
- Which sensitive documents arrive on personal phones or chat apps?
- How often do teams ask for a document the business has already received?
- When clients need proof of a check, do they receive the document or a confirmation?
- What happens to copies left in mailboxes and downloads after the record is filed?

## Article summary

When sensitive information reaches the business through chat, forwarding and repeat requests, it leaves copies behind at every step, and each copy is a point of exposure the business cannot see or protect. Designing one route per type of information, with a single intake, a single home and access instead of copies, reduces that exposure and the administrative effort around it. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how sensitive data moves through your operations and how Mellorca may be able to help.
