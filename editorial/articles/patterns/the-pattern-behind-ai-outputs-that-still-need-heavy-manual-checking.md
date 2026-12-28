---
hub: patterns
record_id: PAT-388
slug: the-pattern-behind-ai-outputs-that-still-need-heavy-manual-checking
title: The Pattern Behind AI Outputs That Still Need Heavy Manual Checking
description: Staff reread source documents line by line before trusting anything the assistant produced. Why outputs without sources or a definition of correct turn review into a redo.
lead: Staff reread source documents line by line before trusting anything the assistant produced. Why outputs without sources or a definition of correct turn review into a redo.
category: AI Readiness, Agents & Intelligent Operations
published_date: 2026-12-28
updated_date: 2026-12-28
eyebrow: AI Readiness, Agents & Intelligent Operations
pattern_family: AI Readiness, Agents & Intelligent Operations
observable_condition: Staff use an AI assistant daily but recheck every output line by line against the original documents, so review takes as long as or longer than doing the task by hand.
primary_identification: Unverifiable AI output: outputs carry no source trail, acceptance criteria are not written down and review is all-or-nothing rather than targeted at high-risk facts.
commercial_value_dimensions: Capacity of senior staff, speed, operational risk and return on AI spend
sources:
  - Groundedness detection in Azure AI Content Safety - Azure AI services | https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/groundedness
  - Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile | https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence
related:
  - When an AI Assistant Saves Time but the Process Still Bottlenecks | /patterns/when-an-ai-assistant-saves-time-but-the-process-still-bottlenecks/
  - Why AI Value Depends on Data Access and Data Quality | /patterns/why-ai-value-depends-on-data-access-and-data-quality/
  - Why AI Cannot Fix Fragmented Systems by Itself | /patterns/why-ai-cannot-fix-fragmented-systems-by-itself/
summary: Staff reread source documents line by line before trusting anything the assistant produced. Why outputs without sources or a definition of correct turn review into a redo.
layout: plain
---
## Observable condition

A Cape Town insurance broker started using an AI assistant to draft policy comparison summaries for clients. The drafts arrive in seconds. Then a senior consultant opens the original policy schedules next to the draft and checks every excess, every limit and every exclusion, line by line, before anything goes to the client. On a busy day the checking takes longer than writing the summary by hand used to.

The same thing happens across the office. A bookkeeper asks the assistant to reconcile a supplier statement and then re-ticks every line against the ledger. A sales coordinator uses it to extract order details from emailed purchase orders and then reopens each attachment to confirm the quantities. Nobody trusts the output enough to use it as it stands, and nobody can say which parts of it are safe to skip.

The tool is in use every day. The time it was expected to save is spent checking it.

## Realisation

The realisation is that heavy manual checking is not a sign that people are being overcautious, and it is not always a sign that the tool is poor. It is usually a sign that the output arrives without the things a reviewer needs to check it efficiently: where each fact came from, what the tool was asked to do, which parts it was unsure about and what "correct" looks like for this kind of work.

When those things are missing, the only safe review is a full redo. The consultant cannot check the excess figure against its source, because the draft does not say which schedule or page it used. So they reread the whole schedule. The review is not slow because people are thorough. It is slow because the output gives them nothing to check against.

**Realisation prompt:** take one AI-assisted task your team does every week. When someone reviews the output, are they checking it against something specific, or are they quietly doing the task again?

## Identification

This is a pattern of unverifiable AI output. The visible symptom is review effort that matches or exceeds the effort the AI was meant to remove. The common assumption is that the model is not accurate enough yet and a better one will fix it. The structural cause is that the work was set up so that outputs are not traceable to their sources, the acceptance criteria are not written down, and review is all-or-nothing rather than targeted at the parts that carry risk.

It sits beside the discovery note on [AI outputs accepted without defined review thresholds](/discovery/ai-outputs-accepted-without-defined-review-thresholds/), which looks at the opposite failure: output passed on with too little checking. Both come from the same gap. Without a defined standard for what must be checked and how, a team either checks everything or checks nothing.

## Diagnosis

- **No source trail.** The output states facts without showing which document, record or page each one came from, so a reviewer cannot spot-check; they have to start again.
- **The source material is not supplied.** The tool is asked a question in general terms instead of being given the specific schedule, statement or order to work from, so it fills gaps with plausible text.
- **No written definition of correct.** Nobody has listed which fields must match the source exactly, which can be paraphrased and which must never be guessed.
- **Risk is not separated.** A misspelled client name and a wrong policy limit get the same level of review because the task was never split into high-risk and low-risk parts.
- **Errors are fixed, not recorded.** Reviewers correct mistakes in the draft and move on, so nobody learns which kinds of error recur and whether the setup is improving.

The technology itself recognises the issue. [Microsoft's documentation on groundedness detection](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/groundedness) describes ungrounded output as information that is non-factual or inaccurate compared with what was present in the source materials, and explains that a check of this kind needs the source material supplied alongside the response. The point for a business is broader than any one product: an output can only be checked efficiently against a source that travels with it.

## Commercial impact

The commercial value at stake is capacity, speed, risk and the return on the AI spend.

Capacity is lost because the people doing the checking are usually the most experienced staff. Their time is the scarcest in the business, and it is being used to reread documents instead of advising clients or handling exceptions.

Speed does not improve. The draft is instant, but the work is not finished until the check is done, and the check now queues behind the senior person's other tasks.

Risk is uneven. Full checking holds while the team is fresh. Under pressure, people begin to skim, and because the review was never targeted, the skimmed parts may be exactly the ones that matter.

The return on AI spend becomes hard to defend. Licences are paid for, and the business is running the old process and a new checking process side by side.

## Common misidentification

The first response is often to switch tools or wait for a newer model. Better models help, but a better model that still gives no source trail and works without a definition of correct leaves the reviewer in the same position.

A second response is to tell staff to trust the output more. That shifts the problem from cost to risk. If people cannot see why an output is right, asking them to accept it simply removes the check.

A third is to conclude that the task is not suitable for AI. Sometimes that is true. Often the task is suitable, but it was handed over as a loose request rather than a defined piece of work with inputs, outputs and checks.

## Possibility

In a better state, the AI is given the specific source material for each job and asked to cite it. Every figure in the policy comparison points to the schedule and section it came from. A short written standard says which fields must match the source exactly and which may be summarised. Review is targeted: the reviewer checks the high-risk fields against their cited sources and reads the rest for sense. Errors are logged by type, and the setup is adjusted when one type keeps recurring.

This is consistent with the [NIST Generative AI Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence), a voluntary companion to the AI Risk Management Framework that treats evaluation as part of how generative AI is used, not only how it is built. For a small business, evaluation can be as simple as a written standard and an error tally.

Review time then falls for a reason the team can see, and the senior consultant can say with confidence which parts of the output they checked. The Insight on [how to give AI the context it needs without giving it everything](/insights/how-to-give-ai-the-context-it-needs-without-giving-it-everything/) covers the supply side of this: getting the right source material to the tool for each task.

## Intervention

Start with one task where checking is heaviest. Treat it as a small piece of process design under the wider heading of [AI and automation](/topics/ai-and-automation/), not as a tool problem. Work out what the reviewer is actually verifying, then change the setup so the output makes that verification quick.

Where the task runs often enough to justify it, the work can be built into a defined workflow with fixed inputs, cited outputs and a recorded review step, which is the kind of change covered by our [business automation and AI workflows](/services/business-automation-ai-workflows/) service.

## Practical next actions

1. **Time the check.** For one AI-assisted task, record how long the draft takes and how long the review takes, for a week.
2. **Ask reviewers what they verify.** List the specific facts they check and where they look to confirm each one.
3. **Supply the source with the request.** Give the tool the actual document or record for each job instead of a general instruction.
4. **Require citations.** Ask for every figure or key fact to name the source and location it came from.
5. **Write a one-page standard.** Mark which fields must match the source exactly, which can be summarised and which must never be guessed.
6. **Log errors by type.** Keep a simple tally of what reviewers correct, and review it monthly to decide what to change.

## Common questions

### Is heavy checking a sign we picked the wrong AI tool?

Not necessarily. Most heavy checking comes from how the task is set up: no source material supplied, no citations and no written standard for what correct means. Fix the setup first, then judge the tool.

### Should we ever stop checking AI output altogether?

For low-risk parts of a task, light review may be enough once error rates are known. High-risk facts such as amounts, limits, dates and names should keep a targeted check against their cited source.

### How do we know whether the checking burden is falling?

Time the review step before and after the changes, and track the error tally by type. If review time falls while recorded errors stay flat or drop, the setup is improving.

## Diagnostic questions

- For your most-used AI task, is review time shorter than the time the task took by hand?
- Can a reviewer see, for each key fact in an output, which source it came from?
- Is there a written standard for which parts of the output must match the source exactly?
- Do your most experienced people spend part of their week rereading documents to check AI drafts?
- Does anyone record the kinds of errors reviewers find, or are they corrected and forgotten?

## Article summary

When AI outputs still need heavy manual checking, the saving is absorbed by review, usually by the most experienced people in the business. The cause is rarely caution or a weak tool alone. It is output that arrives without sources, a definition of correct or a way to target the check. Supplying source material, requiring citations, writing a short standard and logging errors turns review from a full redo into a focused check. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where your AI-assisted work is being redone and how Mellorca may be able to help.
