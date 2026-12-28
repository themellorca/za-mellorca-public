---
hub: patterns
record_id: PAT-393
slug: the-cost-of-giving-ai-access-without-observability
title: The Cost of Giving AI Access Without Observability
description: When an AI tool connected to mailboxes and customer records may have sent the wrong file, missing activity records turn one question into a business-wide unknown.
lead: When an AI tool connected to mailboxes and customer records may have sent the wrong file, missing activity records turn one question into a business-wide unknown.
category: AI Readiness, Agents & Intelligent Operations
published_date: 2026-12-28
updated_date: 2026-12-28
eyebrow: AI Readiness, Agents & Intelligent Operations
pattern_family: AI Readiness, Agents & Intelligent Operations
observable_condition: AI tools are connected to shared mailboxes, files and customer systems with broad access, and when a possible error or exposure occurs nobody can establish what the tool read, sent or changed, or who prompted it.
primary_identification: AI access without observability: access is granted for convenience while logging, retention, attribution to individual users and review are never decided, leaving no evidence trail.
commercial_value_dimensions: Regulatory and data protection risk, investigation cost, customer trust and continuity of AI adoption
sources:
  - LLM06:2025 Excessive Agency | https://genai.owasp.org/llmrisk/llm062025-excessive-agency/
  - Audit logs for Copilot and AI applications | https://learn.microsoft.com/en-us/purview/audit-copilot
  - Section 22 Notification of security compromises - POPIA | https://popia.co.za/section-22-notification-of-security-compromises/
related:
  - Why AI Value Depends on Data Access and Data Quality | /patterns/why-ai-value-depends-on-data-access-and-data-quality/
  - Why AI Cannot Fix Fragmented Systems by Itself | /patterns/why-ai-cannot-fix-fragmented-systems-by-itself/
  - When Automation and AI Are Confused With Each Other | /patterns/when-automation-and-ai-are-confused-with-each-other/
summary: When an AI tool connected to mailboxes and customer records may have sent the wrong file, missing activity records turn one question into a business-wide unknown.
layout: plain
---
## Observable condition

A Cape Town recruitment agency connects an AI assistant to its shared candidates mailbox, its document storage and its CRM. Consultants use it to summarise CVs, draft shortlists and send introductions to client companies. Setup took an afternoon. The person who set it up chose the broadest access option offered, because the narrower ones kept producing "I can't find that" answers.

Two months later, a candidate phones in anger. Her CV, with her ID number and salary history, has reached a company she never applied to, and it happens to be her current employer. The consultant involved says they did not send it. The assistant may have done so while drafting a batch of introductions. Nobody can check. There is no record of which documents the assistant opened, what it sent, which consultant prompted it or whether it acted on other candidates' files in the same way.

The agency cannot tell the candidate what happened, cannot say whether others are affected and cannot decide whether this is one mistake or many.

## Realisation

The realisation is that granting an AI tool access to business systems is a decision with two halves, and most businesses only make the first. The first half is what the tool can reach and do. The second is how the business will see what it actually reached and did. Without the second half, every question after an incident becomes unanswerable, and the business has to assume the worst.

That assumption is expensive. If you cannot show which records were touched, you cannot limit the scope of an investigation, a customer notification or a clean-up. A tool that may have read one file must be treated as though it may have read all of them.

**Realisation prompt:** for each AI tool connected to your mailboxes, files or customer systems, could you produce, today, a list of what it accessed and changed last Tuesday, and who asked it to?

## Identification

This is a pattern of AI access without observability. The visible symptom is an incident or dispute that cannot be investigated because there is no record of the AI's activity. The common assumption is that logging is a technical detail that can be added later, or that the vendor keeps records by default. The structural cause is that access is granted for convenience during setup, while decisions about logging, retention and review are never made, so the business holds broad machine access with no evidence trail.

The live pattern on [AI agents that can act while governance cannot see them](/patterns/when-ai-agents-can-act-but-governance-cannot-see-them/) describes the oversight gap in general terms. This pattern focuses on its price: what it costs, in investigation, notification and lost trust, when something goes wrong and there is nothing to look at.

## Diagnosis

- **Access is set for convenience.** The broadest option is chosen during setup because it makes the tool work first time, and nobody returns to narrow it.
- **Logging is assumed, not checked.** The business believes the vendor records activity, but has never looked at what is recorded, for how long or who can see it.
- **Actions are not tied to people.** The tool acts through a shared account or a service connection, so a record, if one exists, shows the tool but not which employee prompted it.
- **Reads are invisible.** Even where changes are logged, the documents the tool opened to produce an answer often are not, so data exposure cannot be assessed.
- **Nobody reviews anything.** Without a routine look at activity, unusual behaviour such as bulk sends or access to sensitive folders goes unnoticed until a customer reports it.

Security guidance treats this as a core control. [OWASP's entry on excessive agency in AI applications](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) lists excessive functionality, excessive permissions and excessive autonomy as root causes, and notes that logging and monitoring the activity of extensions and downstream systems helps detect undesirable actions so that teams can respond. Limiting access reduces the damage; observing activity is how the business finds out it is happening.

## Commercial impact

The commercial value at stake is risk, investigation cost, customer trust and the business's ability to keep using AI with confidence.

Investigation cost rises sharply. Without records, staff reconstruct events from memory, sent folders and guesswork, and still cannot reach a firm conclusion.

Regulatory exposure widens. Where personal information may have been accessed by someone not entitled to it, [section 22 of POPIA](https://popia.co.za/section-22-notification-of-security-compromises/) requires the responsible party to notify the Information Regulator and affected data subjects as soon as reasonably possible, with enough information for them to take protective measures, including the possible consequences of the compromise. A business that cannot establish which records were touched cannot describe those consequences precisely, and may have to treat a much larger group as affected.

Customer trust suffers most when the business cannot explain itself. "We don't know what happened" is harder for a customer to accept than a clear account of a mistake and its fix.

AI adoption stalls. After an unexplained incident, the safe reaction is to disconnect the tool, and the business loses the benefits it was getting.

## Common misidentification

The usual response is to blame the AI tool and remove it. That ends the immediate risk but leaves the business no better prepared for the next tool it connects.

A second response is to blame the employee. Without records, that judgement rests on assumption, and it may be unfair as well as wrong.

A third is to rely on the vendor's assurances about data handling. Those assurances concern the vendor's own processing; they do not tell the business what its own users and agents did with the access it granted.

## Possibility

In a better state, connecting an AI tool to a business system is treated like giving a new staff member access. Before access is granted, someone confirms what will be recorded: which user prompted the tool, which resources it read, what it created, changed or sent, and when. Retention is set for long enough to support investigations. Access is narrowed to the folders and records the task needs. A named person looks at activity regularly, with attention to bulk actions and sensitive data.

Some platforms provide much of this already. [Microsoft's documentation on audit logs for Copilot and AI applications](https://learn.microsoft.com/en-us/purview/audit-copilot) describes records showing which user interacted with the tool, when and where, along with references to the files, sites and other resources accessed to produce a response, including the nature of the access such as read, create or modify. The business still has to turn auditing on where needed, know where to find the records and decide who reviews them. The Insight on [how to keep a reliable record of what your AI agents did](/insights/how-to-keep-a-reliable-record-of-what-your-ai-agents-did/) covers the design of that record in more detail.

## Intervention

Start with the AI tools already connected to systems that hold personal or financial information. Treat observability as a condition of access, not a later improvement. This belongs to [security, access and compliance](/topics/security-access-and-compliance/), and for tools that span several systems it is worth designing access and logging together as part of [systems implementation and integration](/services/systems-implementation-integration/) work.

## Practical next actions

1. **List connected AI tools.** Record every AI assistant, agent or integration that can read or act on mailboxes, files, CRM, accounting or HR systems.
2. **Check what is recorded.** For each, confirm whether you can see who prompted it, what it accessed, what it changed or sent, and for how long records are kept.
3. **Run a test question.** Pick a date and try to produce a list of what one tool accessed that day; where you cannot, treat it as a gap to close.
4. **Narrow access to the task.** Remove broad permissions set during setup and limit each tool to the folders and records its job needs.
5. **Tie actions to individuals.** Avoid shared accounts so that each AI action can be traced to the employee who requested it.
6. **Assign a reviewer.** Name someone to look at AI activity regularly, starting with bulk sends and access to sensitive data.

## Common questions

### Does our AI vendor keep logs of what the tool does?

Some do, but what is recorded, for how long and who can see it varies widely. Check the specific tool and confirm that you can find and read the records yourself before you need them.

### Why does it matter what the AI read, not just what it changed?

Data exposure happens when information is read and passed on, even if nothing is changed. Without a record of reads, you cannot tell which records may have been exposed.

### Is observability only important for large AI deployments?

No. A single assistant connected to a shared mailbox can reach a great deal of personal information. The scale of access, not the size of the business, decides how much visibility you need.

## Diagnostic questions

- Which AI tools in your business can read or send from shared mailboxes or customer records?
- If a customer asked what your AI tool did with their information, could you answer from records?
- Were AI access permissions narrowed after setup, or left at the broadest option?
- Can each AI action be traced to the employee who prompted it?
- Does anyone review AI activity before a problem is reported?

## Article summary

Giving AI tools access to business systems without the ability to see what they did leaves the business unable to investigate incidents, unable to limit the scope of a data compromise and unable to explain itself to customers. The cost appears only when something goes wrong, and then it is large. Treating logging, retention, narrowed access and regular review as conditions of access turns an unanswerable incident into a manageable one. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine what your AI tools can reach, what you can see and how Mellorca may be able to help.
