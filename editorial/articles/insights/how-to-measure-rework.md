---
hub: insights
record_id: INS-266
slug: how-to-measure-rework
title: How to Measure Rework
description: A practical method for counting work that has to be done twice: defining a rework event, first-pass yield per step, rolled yield across a process, and turning the numbers into hours and rand.
lead: A practical method for counting work that has to be done twice: defining a rework event, first-pass yield per step, rolled yield across a process, and turning the numbers into hours and rand.
category: Process Improvement
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Process Improvement
sources:
  - What are throughput yield (YTP) and rolled throughput yield (YRT)? - Minitab | https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/six-sigma/supporting-topics/what-are-throughput-yield-ytp-and-rolled-throughput-yield-yrt/
  - Muda, Mura, Muri - Get a Quick Introduction - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/muda/
related:
  - How to Measure Handoff Quality | /insights/how-to-measure-handoff-quality/
  - How to Measure the Cost of Operational Friction | /insights/how-to-measure-the-cost-of-operational-friction/
  - How to Measure Process Cycle Time | /insights/how-to-measure-process-cycle-time/
summary: A practical method for counting work that has to be done twice: defining a rework event, first-pass yield per step, rolled yield across a process, and turning the numbers into hours and rand.
layout: plain
---
Most businesses know they redo work. Quotes are reissued because a price was wrong, orders are re-picked because the address changed, invoices are credited and re-raised, onboarding forms go back to the customer for a missing signature. What few businesses know is how much of it there is, where it starts and what it costs. Without those numbers, rework stays an irritation that everyone talks about and nobody budgets to fix.

Measuring rework does not need a quality department or specialist software. It needs a clear definition, a small set of counts taken at the right points, and the discipline to keep counting long enough to see a trend. Our article on [finding rework inside a business process](/insights/how-to-find-rework-inside-a-business-process/) covers how to spot it. This piece is about putting numbers on it once you know where to look.

## Start with a definition everyone can apply

Rework is any repeat of a step that should have been done once, caused by something being wrong, incomplete or late the first time. The definition needs to be strict enough that two people looking at the same case would count it the same way. Three tests help:

- **Was the step already performed?** Doing something for the first time, even slowly, is not rework.
- **Was the repeat caused by a defect?** A wrong price, missing document, incorrect quantity or misunderstood instruction counts. A customer genuinely changing their mind is a change request, which you may want to track separately.
- **Did it consume someone's time?** An automatic retry that costs nothing is not worth counting. A person correcting and resending is.

Write the definition down with three or four examples from your own business, and agree on it with the team leads who will do the counting. Disagreement about what counts is the most common reason rework numbers are ignored.

## Measure first-pass yield at each step

The most useful single rework measure comes from manufacturing quality practice: the share of items that pass a step correctly the first time. Minitab's support documentation on [throughput yield and rolled throughput yield](https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/six-sigma/supporting-topics/what-are-throughput-yield-ytp-and-rolled-throughput-yield-yrt/) defines throughput yield as the share of units that pass a step without scrap or rework: good units out divided by units entering the step.

The idea transfers directly to office and service work. For a quoting step, count the quotes issued in a month and the quotes that went out without needing correction. For order capture, count the orders entered and those that reached dispatch without being amended because of a capture error. For invoicing, count invoices raised and those never credited or reissued.

You do not need perfect data to start. A tally kept by the person who does the correction, a status value such as "returned for correction" in your system, or a simple tag on reissued documents is enough for the first month.

## Multiply the steps to see the whole process

A process with several steps can look healthy step by step and still be poor overall. Minitab's worked example uses three label-making steps with yields of 95%, 84% and 88%. Multiplied together, the rolled throughput yield is about 70%: only seven in ten labels make it through every step correctly.

The same arithmetic applies to a customer order that passes through sales, credit check, picking, delivery and invoicing. If each step gets it right 95% of the time, the chance an order goes through all five cleanly is about 77%. Nearly one order in four is touched twice somewhere. That figure is usually a surprise to management, and it explains why teams feel busier than order volumes suggest.

## Record where rework is caused, not just where it is found

Rework is usually discovered downstream of where it was created. The warehouse finds the wrong delivery address; sales captured it. Finance finds the missing purchase order number; the customer onboarding step never asked for it. If you only record where the correction happens, you will blame the wrong team and fix the wrong step.

For every rework event, capture two fields: the step where it was found and the step where the error originated. Add a short reason code from a list of no more than eight options, such as missing information, wrong information, duplicate record, late information, system error and unclear instruction. After a month, a simple count by origin and reason usually shows that a small number of causes account for most of the repeats. Our piece on [what information must move with the work](/insights/what-information-must-move-with-the-work/) explains why missing information at handoffs is so often the source.

## Convert counts into time and money

Counts persuade operations people. Rand values persuade owners and finance. To convert, time a handful of typical corrections for each reason code: how long it takes to find the problem, fix it, communicate with the customer or colleague, and redo the affected steps. Multiply the average time by the number of events and by a loaded hourly cost for the people involved.

Lean practice treats rework as waste: the Lean Enterprise Institute's [lexicon entry on muda](https://www.lean.org/lexicon-terms/muda/) uses a rework operation as its example of activity that consumes resources without creating value for the customer, and notes that some of this waste cannot be removed quickly because the underlying process is not capable. That is a useful reminder when you present the numbers. Some rework will only disappear once the step that creates it is redesigned.

Add the costs that are not labour: courier fees for redelivery, credit notes written off, discounts given to apologise, and customer churn where you can trace it. Keep these separate from the labour estimate so nobody can dismiss the whole figure because one assumption is debatable.

## A hypothetical example

Consider a hypothetical Gauteng building-supplies distributor with about 40 staff. Sales complained that the warehouse was slow; the warehouse said orders were wrong. The operations manager added a "corrected" flag and an origin field to the order record and asked team leads to use them for six weeks.

The counts showed that about 14% of orders needed correction before dispatch, and more than half of those corrections originated at order capture, mostly delivery details and product codes for items with similar descriptions. Each correction took around 20 minutes across sales and warehouse staff. Two changes followed: a required delivery-contact field and a product search that showed pack sizes. Within two months the correction rate halved, and the argument between sales and warehouse stopped, because both teams were looking at the same numbers.

## Keep the measure honest

Rework measures can be gamed. If people are blamed for high counts, corrections go unrecorded or get relabelled as customer changes. Present rework as a property of the process, not a score for individuals. Review the reason codes every quarter so the list stays short and useful. When a cause is fixed, keep measuring for a few months to confirm it stays fixed. Our guide on [measuring whether a workflow is improving](/insights/how-to-measure-whether-a-workflow-is-improving/) covers how to read the trend without overreacting to one bad week. The wider set of reporting articles sits under our [data, reporting and visibility](/topics/data-reporting-and-visibility/) topic.

## Practical next actions

1. Write a one-paragraph definition of rework with examples from your own business and agree it with team leads.
2. Pick one process with obvious repeats and measure first-pass yield at each of its steps for four to six weeks.
3. Capture both where each correction was found and where the error originated, with a short reason-code list.
4. Multiply the step yields to show the rolled yield for the whole process, and share it with the teams involved.
5. Time typical corrections and convert the counts into hours and rand, keeping non-labour costs separate.
6. Fix the largest originating cause first, then keep measuring to confirm the improvement holds.

If you want an outside view of where rework is building up across your systems, our [digital operations improvement](/services/digital-operations-improvement/) work starts with exactly this kind of measurement.

## Common questions

### Should customer changes count as rework?

Track them, but separately. A genuine change of mind is not a defect in your process, although a high rate of changes can point to unclear quoting or poor requirement capture that is worth investigating.

### How long should we measure before acting?

Four to six weeks is usually enough to see the main causes in a process with daily volume. Act on the biggest cause then, and keep counting so you can see whether the fix worked.

### Do we need special software to measure rework?

No. A status value, a flag and a reason field in the system you already use, or even a shared tally, is enough to start. Better tooling is worth considering only once the counting habit exists.
