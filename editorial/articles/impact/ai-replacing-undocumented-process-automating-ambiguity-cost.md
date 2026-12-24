---
hub: impact
record_id: CPS-295
slug: ai-replacing-undocumented-process-automating-ambiguity-cost
title: Using AI on an Undocumented Process: The Cost of Automating Ambiguity
description: When a task lives in one person's head, an AI tool given that task inherits every gap and contradiction in it. The result is confident output that nobody can check, because nobody wrote down what correct looks like.
lead: When a task lives in one person's head, an AI tool given that task inherits every gap and contradiction in it. The result is confident output that nobody can check, because nobody wrote down what correct looks like.
category: Operations
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Operations
commercial_domain: Operations
primary_pain: A process that exists only in an experienced employee's habits is given to an AI tool, which applies its own interpretation of the unwritten rules with no reference point for checking the output
primary_cost_mechanism: Rework and corrections when AI output follows the wrong rules, customer disputes and write-offs from inconsistent decisions, staff time spent checking every output without a standard, and project cost spent on a tool that has to be rolled back
sources:
  - Overview of process mining in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/process-mining-overview
  - Artificial Intelligence Risk Management Framework (AI RMF 1.0) | https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10
related:
  - New Branches, Old Habits: The Cost of Copying Inconsistent Processes as You Expand | /impact/opening-new-branches-copying-inconsistent-processes-scaling-bad-operations-cost/
  - Tasks Given in Passing: The Cost of Work That Disappears Between Conversations | /impact/work-assigned-verbally-then-forgotten-tasks-lost-between-conversations-cost/
  - Growth on Unconnected Systems: Why Integration Problems Get Pricier With Scale | /impact/business-growth-on-systems-not-designed-to-work-together-integration-scaling-cost/
summary: When a task lives in one person's head, an AI tool given that task inherits every gap and contradiction in it. The result is confident output that nobody can check, because nobody wrote down what correct looks like.
layout: plain
---
## The quoting assistant that nobody could correct

A refrigeration and air-conditioning contractor in Cape Town has one estimator who has priced jobs for fifteen years. She knows which sites need scaffolding, which clients always want after-hours work, and when to add a margin for difficult access. When she announces her retirement, the owner decides to use an AI tool to draft quotes from site notes and photos. The first drafts look professional. Within two months, three jobs have been underquoted by a combined R140,000, and one client disputes an invoice because the quote did not mention a call-out fee the estimator always added verbally.

The AI tool was not the root problem. The quoting process had never been written down. The tool was asked to reproduce judgement that existed only in one person's memory, and nobody could say exactly where its output differed from hers.

## Why ambiguity becomes more expensive when it is automated

A person running an informal process quietly resolves its gaps. They remember exceptions, ask a colleague when unsure and notice when something looks wrong. An AI tool does not know which rules are missing. It fills the gaps with plausible assumptions and presents the result with the same confidence as everything else.

Undocumented processes typically contain:

- Exceptions handled from memory, such as special terms for one customer.
- Steps that exist only as habit, like checking a supplier's latest price before quoting.
- Decision thresholds nobody has stated, such as when a discount needs approval.
- Contradictions between how different people do the same task.
- Information pulled from places that are not part of the official system.

When AI replaces such a process, each of these becomes a potential error, and the business has no written standard against which to test the output.

## See the real process before changing it

Mature automation practice starts by establishing how work actually happens. Microsoft's [overview of process mining in Power Automate](https://learn.microsoft.com/en-us/power-automate/process-mining-overview) describes extracting event data from systems of record to visualise how processes really run, find root causes of inefficiency and identify noncompliant variations before deciding what to automate. Small businesses rarely need specialist software for this, but the principle holds: document the process as it is, including the variations, then decide what the AI should do.

Risk frameworks make the same point from a governance angle. The [NIST AI Risk Management Framework](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10) is written for any organisation that designs, deploys or uses AI, and it treats understanding the context in which a system is used as a basic step in managing its risks. A process nobody has described cannot be assessed.

## How automating ambiguity becomes cost

The figures below are illustrative.

### Errors at scale

A person who misprices one job in fifty costs the business occasionally. An AI tool that applies a missing rule wrongly does it on every job of that type. If 30% of quotes involve difficult access and the tool omits a R4,000 access allowance on each, a business issuing 40 quotes a month gives away around R48,000 a month before anyone notices.

### Checking without a standard

Once errors appear, managers start reviewing every output. Without a written process, reviewers check against their own memory, which is slow and inconsistent. Two hours of senior review a day is roughly R20,000 a month in time at a modest rate, often more than the AI tool saves.

### Disputes and write-offs

Customers who receive inconsistent quotes, terms or decisions dispute them. Each dispute takes management time and often ends in a discount.

### Failed project cost

When confidence collapses, the business abandons the tool, writes off the setup and subscription cost and returns to a manual process that is now even more dependent on whoever remains.

## Why businesses skip the documentation step

Documenting a process feels like overhead, while AI feels like progress. The person who knows the process is usually the busiest person in the business, and the AI tool promises to remove the dependency on them without first asking for their time. Vendor demonstrations also use clean, well-defined examples, which hide how much the real process depends on judgement. This pattern is closely related to [automating a broken process without simplifying it](/impact/automating-broken-process-without-simplifying-cost/) and to [knowledge that lives only in people's heads](/impact/same-internal-questions-undocumented-knowledge-cost/).

## The commercial trigger point

The right moment to act is before the AI project starts, or at the latest when the person who knows the process announces they are leaving. Other triggers include a growing error rate in AI-drafted work, customer disputes about inconsistent terms, or managers spending more time checking AI output than the tool saves.

## What better looks like

In a business that does this well, the experienced person spends a few sessions walking through real cases while someone writes down the steps, rules, exceptions and thresholds. The team agrees on one version and removes contradictions. That document becomes the instruction set for the AI tool and the standard for checking its output. The tool is tested against past cases where the correct answer is known before it is trusted with live work, and the process owner reviews a sample of output each week. Capturing and simplifying work before automating it is the core of [digital operations improvement](/services/digital-operations-improvement/), and it is what makes [AI and automation](/topics/ai-and-automation/) dependable rather than a new source of rework.

## Practical next actions

1. **Name the process owner.** Identify the person whose judgement the AI tool is meant to reproduce.
2. **Walk through ten real cases.** Record every step, source, rule and exception they use, including the ones they think are obvious.
3. **Resolve contradictions.** Where different staff do the task differently, agree one standard.
4. **Build a test set.** Collect past cases with known correct outcomes and run the AI tool against them before go-live.
5. **Define what must be checked.** Set which outputs need human review, by value or risk, and who reviews them.
6. **Keep the document alive.** Update it whenever the rules change, and update the AI instructions at the same time.

## Common questions

### Can the AI tool help us document the process?

Yes. It can draft a process description from interviews or past examples, but the experienced person must review and correct it. The draft is a starting point, not the standard.

### How detailed does the documentation need to be?

Detailed enough that a competent new employee could follow it and that a reviewer could tell whether an output is right. Rules, thresholds and exceptions matter more than formatting.

### What if the process is too complex to document?

That is a sign it is not ready for AI. Simplify or split it first, and use AI for the parts that can be clearly defined.
