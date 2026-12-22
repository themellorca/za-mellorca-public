---
hub: insights
record_id: INS-264
slug: how-to-measure-handoff-quality
title: How to Measure Handoff Quality
description: A hand-off can be fast and still fail if the receiving team has to chase missing information or redo work. How to measure hand-off quality through first-pass acceptance, rework, waiting time and questions asked, and use the results to improve.
lead: A hand-off can be fast and still fail if the receiving team has to chase missing information or redo work. How to measure hand-off quality through first-pass acceptance, rework, waiting time and questions asked, and use the results to improve.
category: Process Improvement
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Process Improvement
sources:
  - Value Stream Mapping Overview - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/value-stream-mapping/
  - Google SRE - Incident Management: Key to Restore Operations | https://sre.google/sre-book/managing-incidents/
  - Overview of process mining in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/process-mining-overview
related:
  - How to Measure Rework | /insights/how-to-measure-rework/
  - How to Measure Process Cycle Time | /insights/how-to-measure-process-cycle-time/
  - How to Measure the Cost of Operational Friction | /insights/how-to-measure-the-cost-of-operational-friction/
summary: A hand-off can be fast and still fail if the receiving team has to chase missing information or redo work. How to measure hand-off quality through first-pass acceptance, rework, waiting time and questions asked, and use the results to improve.
layout: plain
---
Most businesses know roughly how fast each team works. Far fewer know how good the work is when it passes from one team to the next. Yet that is where much of the delay and frustration in a process comes from: the order that reaches the warehouse without a delivery address, the job that reaches the technician without the right part number, the new customer whose onboarding stalls because sales did not collect the signed agreement.

Hand-off quality is measurable. Once it is measured, it can be improved.

## What a good hand-off looks like

A good hand-off has three qualities. The receiving team has everything it needs to start without asking. Responsibility transfers explicitly, so there is no moment when nobody owns the work. And the work does not come back because something was wrong or missing.

The second quality is often overlooked. Google's Site Reliability Engineering book, in its chapter on [managing incidents](https://sre.google/sre-book/managing-incidents/), describes how responsibility for an incident is handed over: the outgoing person confirms the incoming one is fully briefed, asks them to accept responsibility explicitly, and does not step away until that acceptance has been given. Business hand-offs rarely need that formality, but the principle applies: work should be accepted, not just sent.

## Five measures of hand-off quality

### 1. First-pass acceptance rate

The share of items the receiving team accepts without needing to query or return them. This is the headline measure. If the warehouse has to query one order in five, the hand-off from sales has a twenty percent failure rate, whatever the speed.

### 2. Return or rework rate

The share of items sent back to the previous team, or corrected by the receiving team, after acceptance. This captures problems discovered later, such as a wrong specification found during production.

### 3. Questions per item

The number of clarifying messages, calls or emails the receiving team needs per item. This is harder to count but very revealing. A simple tally kept by the receiving team for two weeks is often enough.

### 4. Waiting time at the hand-off

The time from when the sending team marks work as done to when the receiving team accepts it. Long waits suggest the receiving team does not see incoming work, or does not trust it enough to start.

### 5. Missing-information categories

When items are queried or returned, record what was missing or wrong, using a short list of categories. This turns the measure into a diagnosis.

## How to collect the data

Start with the simplest method that works. Add a "query" or "returned" status to the system the teams use, with a required reason drawn from a short drop-down list. Record the time when work is marked ready and the time it is accepted. For questions per item, ask the receiving team to tally them for a short period.

Where systems keep a good history, the data may already exist. Microsoft's [process mining overview](https://learn.microsoft.com/en-us/power-automate/process-mining-overview) describes using event data from systems of record to see how processes really run, including identifying opportunities to reduce rework and eliminate pending cases. Even without a process mining tool, a month of status-change history exported from a CRM or job system can show how often items move backwards.

## Use the measures to improve

The measures point to fixes. The Lean Enterprise Institute's definition of [value-stream mapping](https://www.lean.org/lexicon-terms/value-stream-mapping/) emphasises the information flow between steps, not only the work within them, and moving from the current state to a better future state. The missing-information categories show which information is not flowing:

- If the same field is missing repeatedly, make it required before work can move to the next state.
- If the receiving team asks the same questions, add those answers to the hand-off template or form.
- If waiting time is long, give the receiving team a visible queue and an acceptance target.
- If rework is discovered late, add a quick check at acceptance for the most common errors.

## Share the results with both teams

Hand-off measures are about the relationship between two teams, so review them together. The sending team learns what the receiving team needs, and the receiving team sees how its acceptance speed affects the overall flow. Present the measures as a joint problem, not as blame.

## An illustration

Consider a hypothetical Centurion IT services company where sales handed new client contracts to the onboarding team. Onboarding complained about poor hand-offs, and sales complained that onboarding was slow. The operations manager added a "queried" status with reasons and tracked hand-offs for six weeks. First-pass acceptance was about sixty percent. The most common reasons were missing technical contact details and unclear service scope. Sales added both to a required hand-off form in the CRM, and onboarding agreed to accept or query within one working day. Within two months, first-pass acceptance passed ninety percent and the average time from signature to onboarding start halved.

Our articles on [designing a hand-off that cannot depend on memory](/insights/how-to-design-a-handoff-that-cannot-depend-on-memory/) and [what information must move with the work](/insights/what-information-must-move-with-the-work/) cover the design side. More reading is under our [integration and disconnected systems topic](/topics/integration-and-disconnected-systems/), and our [digital operations improvement service](/services/digital-operations-improvement/) helps businesses measure and improve hand-offs.

## Practical next actions

1. Choose one important hand-off between two teams.
2. Add a query or returned status with a required reason from a short list of categories.
3. Record when work is marked ready and when it is accepted, so waiting time can be calculated.
4. Track first-pass acceptance, rework, questions per item and waiting time for four to six weeks.
5. Review the results with both teams and fix the most common missing-information categories at source.

## Common questions

### What is a good first-pass acceptance rate?

It depends on the process, but most routine hand-offs should achieve well over ninety percent once the required information is clear. Rates much below that usually point to a fixable gap.

### Will measuring hand-offs create conflict between teams?

It can if the results are used to blame. Reviewing them jointly and focusing on missing information rather than people usually reduces conflict, because each side sees the other's problem.

### How long should we measure before making changes?

Four to six weeks usually shows the main patterns. Make changes, then keep the measures running so you can see whether they worked.
