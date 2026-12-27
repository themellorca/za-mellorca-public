---
hub: patterns
record_id: PAT-364
slug: the-commercial-cost-of-weak-audit-trails
title: The Commercial Cost of Weak Audit Trails
description: When a price, bank detail or customer record changes and nobody can prove who did it, the business pays in conceded disputes, weaker fraud claims and days of reconstruction.
lead: When a price, bank detail or customer record changes and nobody can prove who did it, the business pays in conceded disputes, weaker fraud claims and days of reconstruction.
category: Security, Access & Operational Risk
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Security, Access & Operational Risk
pattern_family: Security, Access & Operational Risk
observable_condition: Customer disputes, supplier payment problems and audits take days to investigate because nobody can show who changed a price, bank detail or record, or when.
primary_identification: Weak audit trails: shared logins, disabled or short-lived logging and approvals outside the system mean important business actions cannot be proved.
commercial_value_dimensions: Financial and fraud risk, dispute outcomes, governance, regulatory exposure and reputational risk
sources:
  - Introduction to logging for security purposes | https://www.ncsc.gov.uk/guidance/introduction-logging-security-purposes
  - Learn about auditing solutions in Microsoft Purview | https://learn.microsoft.com/en-us/purview/audit-solutions-overview
  - Section 22 Notification of security compromises - POPIA | https://popia.co.za/section-22-notification-of-security-compromises/
related:
  - Why Sensitive Data Travels Through Unnecessary Channels | /patterns/why-sensitive-data-travels-through-unnecessary-channels/
  - The Pattern Behind Credentials Shared in Chat | /patterns/the-pattern-behind-credentials-shared-in-chat/
  - The Risk of Automating a Process With Excessive Permissions | /patterns/the-risk-of-automating-a-process-with-excessive-permissions/
summary: When a price, bank detail or customer record changes and nobody can prove who did it, the business pays in conceded disputes, weaker fraud claims and days of reconstruction.
layout: plain
---
## Observable condition

A Pretoria building supplies distributor receives a call from a long-standing customer disputing an invoice. The customer says the agreed price on a bulk order was changed after the quote was accepted. The sales representative remembers it differently. The ordering system shows the current price, but not who changed it or when. The quote went out from a personal mailbox, and the representative who handled the original negotiation has since left.

The same month, a supplier reports that a payment never arrived. Finance finds that the supplier's bank details were changed in the accounting package a week before the payment run. Several people share the finance login, so the change cannot be traced to anyone. The bank asks for evidence of who authorised the change. The insurer asks the same question. The business spends days pulling emails, screenshots and recollections together, and still cannot give a clear account.

## Realisation

The realisation is that an audit trail is not a compliance accessory. It is the evidence the business relies on whenever it has to prove what happened: to a customer, a supplier, a bank, an insurer, an auditor or a regulator. When that evidence is missing, the business does not avoid the question. It answers it slowly, expensively and with less credibility, and often concedes the point because it cannot prove otherwise.

The UK's National Cyber Security Centre, in its [introduction to logging for security purposes](https://www.ncsc.gov.uk/guidance/introduction-logging-security-purposes), describes logs as the record that lets you establish what happened during an incident, what was affected and whether a fix has worked, and notes that good logging can help reassure customers, suppliers and regulators.

**Realisation prompt:** choose one important record, such as a supplier's bank details or a customer's agreed price, and try to find out who last changed it and when. Note how long that takes.

## Identification

This is a pattern of weak audit trails with a commercial cost. The visible symptom is that disputes, investigations and audits take far longer than they should and end with uncertain answers. The common assumption is that audit trails are an IT or compliance concern. The structural cause is that the business never decided which actions it must be able to prove, so systems were configured, shared and retained without that need in mind.

Two live pages cover parts of this. [Shared logins that hide who performed a business action](/discovery/shared-logins-hide-who-performed-a-business-action/) explains how shared accounts destroy attribution, and [access logs that disappear before the auditor asks](/discovery/access-logs-that-disappear-before-the-auditor-asks/) covers retention. This article looks at the commercial side: what it costs, in money, time and position, when the business cannot answer "who did what, and when?" across its everyday records.

## Diagnosis

- **Shared accounts.** When several people use one login, the trail records the account, not the person.
- **Logging not switched on or not understood.** Many systems can record changes, but the feature is off, limited by licence or never checked.
- **Short retention.** Records exist but expire before anyone needs them. Disputes and frauds often surface months later.
- **Decisions made outside the system.** Approvals given by phone, chat or personal email leave no link to the record that changed.
- **Edits without history.** Spreadsheets and some older systems overwrite values, so only the latest version survives.
- **Nobody owns the question.** No one has listed the actions the business must be able to prove, so nobody has checked that the evidence exists.

## Commercial impact

The commercial value at stake is financial and reputational risk, governance, resilience and continuity. In a dispute, the party with the better record usually prevails. A business that cannot show what was agreed, or who changed a price, often absorbs the loss or gives a credit simply to preserve the relationship.

Fraud recovery depends on evidence. Banks, insurers and investigators ask who authorised a change. Without an answer, claims weaken and internal accountability is impossible, which leaves the same weakness open to be exploited again.

Regulatory obligations assume the business can reconstruct events. When personal information is compromised, [section 22 of POPIA](https://popia.co.za/section-22-notification-of-security-compromises/) requires notification to the Information Regulator and affected people, including the possible consequences, the measures taken and, if known, the identity of the unauthorised person. A business with weak trails struggles to say what was accessed, by whom or how far the compromise reached.

Retention settings matter more than most owners realise. Microsoft's documentation on [auditing solutions in Microsoft Purview](https://learn.microsoft.com/en-us/purview/audit-solutions-overview) notes that the standard audit log is enabled by default and keeps records for 180 days, with longer retention available on higher licences. Anything that happened before that window may simply be gone when the question arrives.

The hidden cost is time. Senior people spend days reconstructing events from inboxes and memory, work that a reliable trail would reduce to minutes.

## Common misidentification

The first misreading is that this only matters for large or regulated companies. Disputes, payment fraud and data incidents affect businesses of every size, and smaller businesses have less capacity to absorb an unproven loss.

The second is that logging everything is the answer. Large volumes of unreviewed logs are expensive to keep and hard to search. The aim is to be able to prove specific, important actions.

The third is to blame individuals for poor records. When the system lets several people share a login and keeps no history, the gap is in the design.

## Possibility

The possibility is a short list of actions the business must always be able to prove, with each one traceable to a named person, a time and a reason. Changes to bank details, prices, credit limits, user access and customer records are typical candidates. For each, the trail is switched on, retained long enough to outlast likely disputes and protected from being edited.

With that in place, a dispute becomes a lookup rather than an investigation. Banks, insurers, auditors and clients get clear answers, and the business can show that its controls work. This is part of the broader approach to [security, access and compliance](/topics/security-access-and-compliance/).

## Intervention

List the ten or so actions that carry the most financial or reputational weight. For each, identify the system where it happens and check whether that system records who made the change, when and what the previous value was.

Remove shared logins from those systems so every action is tied to a person. Switch on change history and audit logging where it is available, and confirm the retention period. Where retention is too short for your dispute and audit cycle, export or extend it.

Move approvals into the system wherever possible, or require the approval reference to be recorded with the change. Test the trail every quarter by picking a recent change and tracing it end to end. A [digital systems audit](/services/digital-systems-audit/) can map which important actions are traceable today and which are not.

## Practical next actions

1. List the business actions you would most need to prove in a dispute or investigation.
2. Check, for each, whether the system records who, when and the previous value.
3. Remove shared logins from finance, sales and administration systems.
4. Confirm audit log retention periods and extend them where they are too short.
5. Record approval references alongside changes to bank details, prices and credit limits.
6. Run a quarterly trace test on one recent change and fix any gaps found.

## Common questions

### Do we need special software to have a good audit trail?

Not always. Many accounting, CRM and office systems already record changes; the issue is often that the feature is off, accounts are shared or retention is short. Start by checking what your current systems can do.

### How long should audit records be kept?

Long enough to outlast the disputes, audits and investigations you are likely to face. The NCSC suggests at least six months for security logs, and many businesses will need longer for financial records.

### Which actions should be traceable first?

Begin with changes that move money or affect what customers are charged, such as supplier bank details, prices and credit limits. Changes to user access come next.

## Diagnostic questions

- How long would it take to find who last changed a supplier's bank details?
- Which finance or sales systems are still accessed through shared logins?
- How long does each key system keep its audit records?
- Where are approvals for price changes and credit limits recorded?
- When did someone last test whether an important change could be traced?

## Article summary

When the business cannot show who changed a price, a bank detail or a customer record, it pays in conceded disputes, weakened fraud claims, slower investigations and lost credibility with clients and regulators. Deciding which actions must always be provable, and making sure each one leaves a trail that lasts, turns those costly reconstructions into quick answers. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where your audit trails fall short and how Mellorca may be able to help.
