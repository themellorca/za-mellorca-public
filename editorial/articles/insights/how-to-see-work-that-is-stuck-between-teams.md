---
hub: insights
record_id: INS-263
slug: how-to-see-work-that-is-stuck-between-teams
title: How to See Work That Is Stuck Between Teams
description: Work rarely gets stuck inside a team; it gets stuck in the gap between teams, where nobody is watching. How to make in-between work visible with clear states, work item age, shared queues and a short daily look at what is waiting.
lead: Work rarely gets stuck inside a team; it gets stuck in the gap between teams, where nobody is watching. How to make in-between work visible with clear states, work item age, shared queues and a short daily look at what is waiting.
category: Workflow Design
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Workflow Design
sources:
  - The Kanban Guide - May 2025 (latest) - Kanban Guides | https://kanbanguides.org/english/
  - Value Stream Mapping Overview - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/value-stream-mapping/
  - Overview of process mining in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/process-mining-overview
related:
  - How to Route Work to the Right Person Automatically | /insights/how-to-route-work-to-the-right-person-automatically/
  - How to Design a Service Delivery Workflow | /insights/how-to-design-a-service-delivery-workflow/
  - What an Operationally Mature Workflow Looks Like | /insights/what-an-operationally-mature-workflow-looks-like/
summary: Work rarely gets stuck inside a team; it gets stuck in the gap between teams, where nobody is watching. How to make in-between work visible with clear states, work item age, shared queues and a short daily look at what is waiting.
layout: plain
---
Ask any team whether they have a backlog and they will show you their queue: the tickets assigned to them, the orders on their screen, the jobs on their board. Ask who is responsible for the order that sales has finished with but production has not yet picked up, and the answer is often silence. That order sits in a gap. Sales thinks it has gone. Production has not seen it. The customer is waiting.

Most delays in cross-team processes happen in these gaps. Each team works reasonably efficiently on what it can see, but the time between teams is invisible, unowned and often longer than the work itself.

## Why in-between work disappears

- **No state for "waiting".** Systems record that work is with sales or with production, but not that it is waiting to be accepted.
- **Hand-offs by message.** Work is passed by email or chat, so it exists in an inbox rather than in a shared queue.
- **Team-only views.** Each team's screen shows its own work, and nobody's screen shows the gap.
- **No measure of age.** Reports count how much work was completed, not how long items have been waiting.

## Step one: map the flow and its gaps

Draw the process from the customer's request to delivery, marking each team and each hand-off. The Lean Enterprise Institute describes [value-stream mapping](https://www.lean.org/lexicon-terms/value-stream-mapping/) as diagramming every step in the material and information flows needed to bring a product from order to delivery, starting with the current state as it really is. For office and service work, the information flow is the important part: how does the next team learn that work is ready for them? Every place where the answer is "someone tells them" is a potential gap.

## Step two: give waiting its own state

The [Kanban Guide](https://kanbanguides.org/english/) asks teams to agree an explicit definition of their workflow, including when work items are started and finished, and treats everything between those points as work in progress. Apply this across teams: add states that make waiting visible, such as "ready for production", "awaiting credit approval" or "with customer for information". Work in these states is in progress for the business, even if no team is actively working on it.

These states belong in the system the teams already use: a status field in the CRM, a column on a shared board, a stage in the job system. Avoid tracking them in a separate spreadsheet that will fall out of date.

## Step three: measure how long items have waited

The same guide defines work item age as the time elapsed since a work item started, and it is the most useful single measure for spotting stuck work. A waiting item does not complain. Its age, however, keeps rising. A simple list of items in waiting states, sorted by how long they have been there, shows immediately where work is stuck.

To calculate age, you need the date and time each item entered its current state. Many systems record this automatically in their history; if yours does not, a "status changed on" field updated by a simple automation is enough.

## Step four: make one view that crosses teams

Create a single view, on a board or a report, that shows all work in the process across all teams, with waiting states highlighted and the oldest items at the top. This is the view nobody currently has. It does not replace each team's own queue; it sits above them.

Where systems keep a good history, process mining can show the same picture from data. Microsoft's [process mining overview](https://learn.microsoft.com/en-us/power-automate/process-mining-overview) describes extracting event data from systems of record to visualise how processes actually run and identify bottlenecks. Even a manual analysis of timestamps for a month of orders can reveal where the longest waits occur.

## Step five: look at it briefly every day

Visibility only helps if someone looks. A ten-minute daily check by the process owner, or a short stand-up with team leads, reviewing the oldest waiting items and agreeing who will move each one, catches most stuck work before customers chase it. Set simple thresholds, such as any order waiting more than one working day for production acceptance, and highlight items that cross them.

## Step six: assign the gap

For each waiting state, decide who is responsible for moving work out of it. Usually that is the receiving team, which should accept or query work within an agreed time. Sometimes it is the sending team, which must complete information before work can be accepted. Either way, the gap should have a name.

## An illustration

Consider a hypothetical Durban signage company where orders moved from sales to design to production to installation. Customers often complained about delays, but each team reported that it turned work around within two days. The operations manager added waiting states to the job system, recorded when each job entered them and built a single cross-team view sorted by age. In the first week, it showed that the longest waits were between design approval by the customer and production acceptance, where jobs sat for an average of four days because production only checked approvals weekly. A daily check of that state cut typical delivery times noticeably without anyone working faster.

Our articles on [why work gets lost between teams](/insights/why-work-gets-lost-between-teams/) and [finding which handoffs are slowing your work down](/insights/how-to-find-which-handoffs-are-slowing-your-work-down/) explore the causes. More reading is under our [manual work and admin topic](/topics/manual-work-and-admin/), and our [digital operations improvement service](/services/digital-operations-improvement/) helps businesses build cross-team visibility into their existing systems.

## Practical next actions

1. Map one cross-team process from request to delivery and mark every hand-off.
2. Add explicit waiting states to the system the teams already use.
3. Record when each item enters its current state so that its age can be calculated.
4. Build one cross-team view of all items, with waiting states highlighted and the oldest at the top.
5. Review the oldest waiting items daily and assign responsibility for moving work out of each waiting state.

## Common questions

### Do we need new software to see stuck work?

Usually not. Most CRMs, job systems and boards can hold extra statuses and a status date. A filtered view sorted by age is often all that is needed.

### Who should own the cross-team view?

The process owner, typically an operations manager responsible for the end-to-end outcome rather than any single team's part of it.

### How do we stop teams moving items to the next state just to look good?

Define what must be true before an item can move, such as required information being complete, and let the receiving team reject items that do not meet it.
