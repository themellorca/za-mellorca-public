---
hub: impact
record_id: CPS-289
slug: ai-productivity-theatre-more-output-same-bottlenecks-cost
title: Busier, Not Faster: When AI Creates More Work Instead of Removing Bottlenecks
description: Longer reports, more emails and more drafts can look like progress. If the step that actually limits delivery has not moved, AI has added reading and review work without improving throughput or margin.
lead: Longer reports, more emails and more drafts can look like progress. If the step that actually limits delivery has not moved, AI has added reading and review work without improving throughput or margin.
category: Technology Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Technology Operations
commercial_domain: Technology Operations
primary_pain: AI tools are used to generate more documents, messages and analysis, while the step that actually limits delivery, such as approvals, scheduling or data capture, stays exactly as slow as before
primary_cost_mechanism: Licence fees and staff time spent producing and reviewing extra AI-generated material, managers' attention consumed by longer outputs, unchanged lead times and revenue capacity, and AI budgets justified by activity rather than by throughput gains
sources:
  - AI-Generated “Workslop” Is Destroying Productivity | https://hbr.org/2025/09/ai-generated-workslop-is-destroying-productivity
  - Overview of process mining in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/process-mining-overview
  - Artificial Intelligence Risk Management Framework (AI RMF 1.0) | https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10
related:
  - Undocumented Servers and Cloud Systems: The Cost of Slow Fixes and Risky Changes | /impact/undocumented-server-hosting-cloud-architecture-slow-troubleshooting-risky-change-cost/
  - Connected but Undocumented: The Cost of Integrations Only One Person Understands | /impact/system-connections-undocumented-maintenance-outages-individual-dependency-cost/
  - When Only Your IT Supplier Knows How Things Work: The Cost of Lock-In | /impact/technology-knowledge-held-only-by-outside-provider-supplier-lock-in-cost/
summary: Longer reports, more emails and more drafts can look like progress. If the step that actually limits delivery has not moved, AI has added reading and review work without improving throughput or margin.
layout: plain
---
## More output, same week

A professional services firm in Durban rolls out an AI assistant to its whole team. Within a month, proposals are longer, meeting notes are more detailed, and internal emails arrive with neat bullet-point summaries. Everyone feels more productive. Yet the time from a client enquiry to a signed engagement has not changed at all, because the real hold-up was always the same: two partners who must review and price every proposal, and who now have longer proposals to read.

This is productivity theatre. The business is visibly busier with AI, and the visible output has grown, but the one step that governs how fast work flows through the business has not moved. In some cases it has got slower.

## Why activity is not throughput

Every process has a constraint: the step with the least capacity relative to demand. In a small business it is often a person, such as an owner who approves, a senior technician who diagnoses or a finance clerk who captures. Speeding up any step before or after that constraint does not increase how much work the business completes. It simply creates a larger queue in front of the bottleneck.

Generative AI is very good at producing text quickly. When it is applied without asking where the constraint is, it usually accelerates the cheapest part of the work, which is drafting, while adding to the most expensive part, which is reading, checking and deciding.

This is not a hypothetical pattern. A [Harvard Business Review article on AI-generated "workslop"](https://hbr.org/2025/09/ai-generated-workslop-is-destroying-productivity) describes a contradiction in companies adopting generative AI: employees are largely following mandates to use it, yet few see real value. The article cites an MIT Media Lab report finding that 95% of organisations see no measurable return on their AI investments.

## Common forms of productivity theatre

- **Longer documents.** Reports and proposals grow because writing is now cheap, but the reader's time is not.
- **More messages.** Summaries, recaps and follow-ups multiply, and inboxes fill with polished text that still needs to be read.
- **Analysis nobody acts on.** Dashboards and commentary are generated weekly, but no decision changes as a result.
- **Drafts that need rework.** Output that looks finished but contains errors or generic content passes the effort of fixing it to the next person, a risk covered in [trusting AI answers without checking](/impact/employees-trust-ai-answers-without-checking-critical-facts-confident-mistakes-cost/).

## How the cost builds up

The figures below are illustrative.

### Licences without gain

Twenty AI licences at around R550 per user per month cost about R132,000 a year. If lead times and output per person are unchanged, that is cost without return.

### Review time at the constraint

If two partners each spend an extra thirty minutes a day reading longer AI-assisted material, that is about 250 hours a year of the scarcest time in the business. At a partner charge-out rate of R1,800 an hour, the opportunity cost is around R450,000 in billable time.

### Rework downstream

When drafts need correction, the time saved in writing is partly or wholly lost in checking. The net effect can be negative.

### Misdirected investment

Perhaps the largest cost is that budget and attention go to visible AI activity, while the real constraint, perhaps an approval process or a scheduling problem, receives no investment at all.

## Finding the bottleneck first

The fix starts with the process, not the tool. Map the steps from customer request to delivered result and measure where work waits longest. Microsoft's [process mining overview](https://learn.microsoft.com/en-us/power-automate/process-mining-overview) explains how event data from systems of record can show how processes really run and reveal bottlenecks and inefficiencies. A smaller business can do the same with timestamps from its job, order or CRM system, or with a simple log over two weeks. Approval delays are a frequent culprit, as explored in [approval queues that block capacity](/impact/approval-queues-blocked-capacity-cost/).

Once the constraint is known, ask a narrower question: can AI remove work from that step? Examples include pre-checking proposals against a pricing rule so the partner reviews only exceptions, extracting data from documents so the capture clerk only verifies, or triaging incoming requests so the senior technician sees only the cases that need them.

## Governing AI by outcome

AI use should be managed like any other operational investment. The [NIST AI Risk Management Framework](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10) is a voluntary framework designed to help organisations of any size manage the use of AI responsibly. Its emphasis on governing and measuring AI use is useful even for a small firm: decide who owns each AI use case, what it is meant to change, and how that change will be measured.

## What better looks like

In the Durban firm, the partners agree a one-page proposal standard, and AI is used to check each draft against pricing rules and past engagements before it reaches them. Partners now review a short exception summary rather than a long document. The enquiry-to-signature time falls from nine days to five. Fewer people use AI for writing, but the people who do use it are working on the constraint. Designing AI around measurable flow is central to [business automation and AI workflows](/services/business-automation-ai-workflows/), and it is one of the recurring themes in [AI and automation](/topics/ai-and-automation/).

## Practical next actions

1. **Name the constraint.** Identify the single step where work waits longest between customer request and delivery.
2. **Measure lead time now.** Record how long work takes end to end before changing anything.
3. **Audit current AI use.** List what AI is being used for and mark which uses touch the constraint and which only produce more material.
4. **Set length and format standards.** Agree short formats for proposals, reports and summaries so AI does not inflate reading time.
5. **Redirect one use case.** Apply AI to remove work from the constraint, such as pre-checking, extraction or triage.
6. **Review after a month.** Compare lead time and throughput, not usage, and keep or stop the use case accordingly.

## Common questions

### How do we know if our AI use is productivity theatre?

Check whether lead times, output per person or margins have changed since adoption. If usage is high but those measures are flat, AI is probably accelerating work that was not the bottleneck.

### Should we stop people using AI for writing?

No, but set expectations on length and quality, and make the writer responsible for checking. The goal is less reading for others, not more.

### What if our bottleneck is a person rather than a process?

That is common in small businesses. Use AI to prepare, filter and pre-check work so that person spends time only on decisions that genuinely need them.
