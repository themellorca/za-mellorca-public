---
hub: patterns
record_id: PAT-324
slug: when-bottlenecks-move-after-you-automate-one-step
title: When Bottlenecks Move After You Automate One Step
description: Speeding up one step often just relocates the queue to the next slowest step. Understanding constraints helps businesses sequence automation so the whole process actually gets faster.
lead: Speeding up one step often just relocates the queue to the next slowest step. Understanding constraints helps businesses sequence automation so the whole process actually gets faster.
category: Approvals, Handoffs & Bottlenecks
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Approvals, Handoffs & Bottlenecks
pattern_family: Approvals, Handoffs & Bottlenecks
observable_condition: After one step is automated or sped up, the end result barely improves or a new backlog appears at a later step.
primary_identification: Shifting bottleneck: improvements were made without identifying the process constraint or preparing the next one, so the queue relocates instead of disappearing.
commercial_value_dimensions: Throughput, cycle time, customer response and return on automation investment
sources:
  - Theory of Constraints (TOC) - Lean Production | https://www.leanproduction.com/theory-of-constraints/
  - https://repository.up.ac.za/server/api/core/bitstreams/27a91d35-9d8f-4f16-8112-f7580ee3504f/content | https://repository.up.ac.za/server/api/core/bitstreams/27a91d35-9d8f-4f16-8112-f7580ee3504f/content
  - Overview of process mining in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/process-mining-overview
related:
  - How to Recognise a Workflow That Needs Orchestration | /patterns/how-to-recognise-a-workflow-that-needs-orchestration/
  - Why Approval Chains Often Outlive Their Original Purpose | /patterns/why-approval-chains-outlive-their-original-purpose/
  - The Pattern Behind Work That Gets Stuck Between Departments | /patterns/the-pattern-behind-work-that-gets-stuck-between-departments/
summary: Speeding up one step often just relocates the queue to the next slowest step. Understanding constraints helps businesses sequence automation so the whole process actually gets faster.
layout: plain
---
## Observable condition

An online homeware retailer in Johannesburg used to have two administrators retyping website orders into its stock and accounting system every morning. Orders placed after lunch were not captured until the next day, and customers complained about slow dispatch. The business connected its online store to the stock system, and order capture became instant. Everyone expected dispatch times to improve.

They got worse. Orders now arrived in the warehouse in a steady stream instead of a morning batch, but the picking team still worked from printed lists, and packing benches were set up for the old rhythm. Within a month the backlog had moved from the office to the warehouse floor. When the owner added two temporary packers, the queue moved again, this time to courier bookings, which one person still did by hand on the courier's website.

## Realisation

The realisation is that every process has a constraint, the step that limits how much the whole process can deliver. Automating a step that is not the constraint changes little. Automating the step that is the constraint helps, but then a different step becomes the limit. The bottleneck has not been removed; it has moved.

This is a core idea of the Theory of Constraints. As the [Lean Production guide to the Theory of Constraints](https://www.leanproduction.com/theory-of-constraints/) sets out in its five focusing steps, once a constraint is broken it moves, and the business should recognise that there is a new constraint and make finding and eliminating it the new priority. A paper by Pieter Pretorius of the [Gordon Institute of Business Science at the University of Pretoria](https://repository.up.ac.za/server/api/core/bitstreams/27a91d35-9d8f-4f16-8112-f7580ee3504f/content) extends the same five steps to policy and behavioural constraints as well as physical ones, which is how most office and service bottlenecks behave.

**Realisation prompt:** think of the last improvement you made to one step of a process. Ask where the queue is now.

## Identification

This is a pattern of the shifting bottleneck. The visible symptom is that an automation or improvement project delivers a local gain but the end result for customers barely changes, or a new backlog appears somewhere else. The common assumption is that the project failed or the new tool is not working. The structural cause is that the process was improved one step at a time without identifying which step actually limits throughput, or without planning for where the constraint would go next.

It is related to [when automation stops at the edge of each system](/patterns/when-automation-stops-at-the-edge-of-each-system/), which is about automation that ends at system boundaries. The shifting bottleneck can happen even inside a single system: whenever one step speeds up, the next slowest step sets the pace.

## Diagnosis

- **Local success, no overall gain.** The automated step is faster, but end-to-end time or output has not improved.
- **A new queue appears.** Work now piles up at a step that used to keep up, because it is receiving work faster or more continuously.
- **Improvement chosen by visibility.** The step automated first was the most annoying or the most visible, not the one limiting throughput.
- **No end-to-end measure.** The business measures the improved step but not the whole flow from order to delivery.
- **Downstream teams not consulted.** The teams after the automated step were not involved in planning, so their capacity and working rhythm were not adjusted.

## Commercial impact

The commercial value at stake is throughput, cycle time and return on investment. An automation that speeds up a non-constraint step costs money and delivers little. One that speeds up the constraint without preparing the next step delivers a short-lived gain and then a new backlog, often with frustrated staff who feel the change made their work harder.

Customer response can get worse before it gets better. In the retailer's case, faster order capture meant customers received order confirmations instantly but waited longer for their goods, a gap that showed up in reviews and repeat purchase rates.

Confidence in improvement suffers. When projects repeatedly fail to move the numbers that matter, leaders lose faith in automation and teams resist the next change.

## Common misidentification

The first misreading is that the automation failed. Usually it worked exactly as designed; it just was not the constraint, or it moved the constraint.

The second is to add people wherever the queue appears. That may be right temporarily, but without identifying the constraint, the business ends up chasing the queue from team to team.

The third is to automate everything at once to avoid the problem. Large, all-at-once projects are riskier and still need to be sequenced around the constraint.

## Possibility

The possibility is to improve processes in the order the constraint dictates. Identify which step limits throughput today, get the most out of it, adjust other steps to support it, and only then invest to expand it. Before acting, predict where the constraint will move and prepare that step too.

Seeing the real flow helps. Microsoft describes [process mining in Power Automate](https://learn.microsoft.com/en-us/power-automate/process-mining-overview) as using event data from systems of record to show how processes are actually executed and to identify bottlenecks and the root causes of inefficiency. Even without specialist tools, timestamps from the systems a process already uses, such as order, pick, pack and dispatch times, can show where work waits longest.

## Intervention

Map the end-to-end process and measure how much work each step can handle per day and how much is waiting in front of it. The step with the largest and most persistent queue is your current constraint.

Before investing, exploit the constraint: remove interruptions, make sure it never waits for inputs and stop sending it work that does not need it. Then align upstream steps so they do not flood it.

When you do automate or add capacity, look one step ahead. Estimate the new volume and rhythm the next step will receive, and adjust staffing, layout or tools there before go-live.

After every change, measure the whole flow, not just the improved step, and expect to repeat the cycle. Treat the moving constraint as a sign of progress rather than failure.

## Practical next actions

1. Map your key process end to end and record daily capacity and queue size at each step.
2. Identify the step with the largest persistent queue and treat it as the current constraint.
3. Remove interruptions and unnecessary work from the constraint before buying anything.
4. For any planned automation, estimate how it will change the volume and timing of work reaching the next step.
5. Prepare the next step's capacity and working pattern before the change goes live.
6. Track end-to-end throughput and cycle time after each change, not only the improved step.

## Common questions

### Does a moving bottleneck mean the automation was a mistake?

Usually not. If the automated step was the constraint, the gain is real; the new bottleneck simply shows where to improve next. The mistake is not planning for it.

### How do we find the constraint without specialist software?

Look for where work queues up most persistently, using system timestamps, job lists or a simple daily count. The step with the biggest and most stable queue is usually the constraint.

### Can the constraint be a policy rather than a team?

Yes. Approval rules, batch schedules or working hours can limit throughput as much as people or machines, and are often the cheapest constraints to change.

## Diagnostic questions

- After your last automation, did end-to-end delivery time actually improve?
- Where does work queue up longest in your process today?
- Was the first step you automated chosen because it limited throughput or because it was frustrating?
- Were downstream teams involved when the upstream step was changed?
- Do you measure the whole flow or only the steps you have improved?

## Bottom line

When you automate one step, the bottleneck moves to the next slowest one. Find the real constraint first, prepare the step that will become the next constraint, and measure the whole flow, and each improvement will add up instead of simply relocating the queue.

## Article summary

If automating one step created a backlog somewhere else, the process has a shifting constraint. Sequencing improvements around that constraint protects throughput, customer response and the return on automation spending. Read more on [AI and automation](/topics/ai-and-automation/), or see how our [business automation](/services/business-automation/) work plans changes across the whole flow. If this sounds familiar, [start a conversation](/contact/) about where your bottleneck is today.
