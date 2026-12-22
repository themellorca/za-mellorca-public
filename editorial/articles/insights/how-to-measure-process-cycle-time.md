---
hub: insights
record_id: INS-265
slug: how-to-measure-process-cycle-time
title: How to Measure Process Cycle Time
description: Cycle time tells you how long work really takes from start to finish, but only if start and finish are defined clearly and the numbers are read properly. How to define, calculate and interpret cycle time for business processes, and what to do with the results.
lead: Cycle time tells you how long work really takes from start to finish, but only if start and finish are defined clearly and the numbers are read properly. How to define, calculate and interpret cycle time for business processes, and what to do with the results.
category: Process Improvement
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Process Improvement
sources:
  - Cycle Time - How to Calculate It - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/cycle-time/
  - Configure lead time and cycle time widgets - Azure DevOps | https://learn.microsoft.com/en-us/azure/devops/report/dashboards/cycle-time-and-lead-time
  - The Kanban Guide - May 2025 (latest) - Kanban Guides | https://kanbanguides.org/english/
related:
  - How to Measure Handoff Quality | /insights/how-to-measure-handoff-quality/
  - How to Measure Rework | /insights/how-to-measure-rework/
  - How to Find Steps That Exist Only Because the System Is Bad | /insights/how-to-find-steps-that-exist-only-because-the-system-is-bad/
summary: Cycle time tells you how long work really takes from start to finish, but only if start and finish are defined clearly and the numbers are read properly. How to define, calculate and interpret cycle time for business processes, and what to do with the results.
layout: plain
---
"How long does it take us to process a new order?" is a simple question that many businesses cannot answer with confidence. The sales team says a day. The warehouse says two hours. The customer says a week. Each is measuring something different, from a different starting point, and none is measuring consistently.

Cycle time is the measure that settles this, provided it is defined carefully and read properly.

## Cycle time and lead time

The Lean Enterprise Institute's lexicon defines [cycle time](https://www.lean.org/lexicon-terms/cycle-time/) as the time required to complete a process, as timed by actual measurement. It distinguishes this from lead time, the time for something to move all the way through a process from start to finish, and order lead time, which adds the waits before and after and represents how long the customer actually waits. It also defines value-creating time, the part of the work that transforms the product in a way the customer would pay for, which is usually much less than cycle time.

Microsoft's documentation on [lead time and cycle time in Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/report/dashboards/cycle-time-and-lead-time) uses a practical version of the same distinction: lead time runs from when an item is created to when it is completed, and cycle time runs from when work first starts on it to when it is completed. The [Kanban Guide](https://kanbanguides.org/english/) defines cycle time as the elapsed time between when a work item started and when it finished, and requires teams to agree explicitly when work counts as started and finished.

For a business process, both are useful. Lead time reflects the customer's experience. Cycle time reflects how long the business takes once it begins. A large gap between them means work waits before anyone starts it.

## Step one: define start and finish precisely

Ambiguous definitions are the main reason cycle time figures disagree. For each process, write down the exact events that mark the start and the finish, using events the system already records:

- Order processing might start when the order is confirmed in the sales system and finish when the delivery note is signed.
- Supplier invoice processing might start when the invoice is received in the accounts mailbox and finish when it is approved for payment.
- Customer onboarding might start when the contract is signed and finish when the first service is delivered.

Choose finish events that reflect the outcome the customer or business cares about, not the end of one team's part.

## Step two: collect timestamps

For each item, you need the date and time of the start and finish events. Most CRMs, job systems and accounting packages record these in their history or audit logs. If they do not, add a status date that updates automatically when the status changes. Measure in working hours or working days where weekends and public holidays would distort the figures.

## Step three: decide how to handle rework

Some items finish, then reopen. Microsoft's documentation explains that for reactivated items, cycle time runs from the first time the item entered an in-progress state to the final time it was completed, so the figure includes the rework. That is usually the right choice for business processes too, because it shows the full time the work really took. Record separately how many items were reopened.

## Step four: read the distribution, not just the average

An average cycle time hides the items that took far longer than usual, which are often the ones customers complain about. Look at the spread: the time within which half of items finish, and the time within which most, say eighty-five or ninety percent, finish. Microsoft's cycle time charts plot each completed item, with a moving average and a band showing typical variation, so that outliers stand out. A simple scatter chart in a spreadsheet, with completion date along the bottom and cycle time up the side, does the same job.

## Step five: watch the work still in progress

Cycle time is measured only when work finishes, so it reports problems late. The Kanban Guide's work item age, the time since an unfinished item started, gives early warning. If several open items are already older than your usual ninetieth-percentile cycle time, the figure for next month is going to worsen.

## Step six: use it to improve

Cycle time becomes useful when it is broken down. Measure time in each state of the process, and compare it with the time spent actively working. The difference is waiting. In most office processes, waiting accounts for most of the cycle time, and the biggest improvements come from reducing waits between steps rather than speeding up the steps themselves.

## An illustration

Consider a hypothetical Kimberley engineering consultancy that believed its quotations took about two days. Using timestamps from its CRM, it measured cycle time from enquiry logged to quote sent for three months. Half of quotes went out within two working days, but ninety percent took up to nine, and the slowest took weeks. Breaking the time down showed that most delay sat in waiting for a senior engineer's technical review. The consultancy introduced a daily review slot and allowed standard quotes below a set value to skip the review. Three months later, ninety percent of quotes went out within four working days.

Our articles on [what to measure at each stage of a workflow](/insights/what-to-measure-at-each-stage-of-a-business-workflow/) and [why every workflow needs a clear start and end](/insights/why-every-workflow-needs-a-clear-start-and-end/) support this method. More reading is under our [data, reporting and visibility topic](/topics/data-reporting-and-visibility/), and our [digital operations improvement service](/services/digital-operations-improvement/) helps businesses measure and reduce cycle time.

## Practical next actions

1. Choose one process and define its start and finish events precisely, using events your systems record.
2. Extract timestamps for three months of completed items and calculate cycle time in working days.
3. Report the time within which half and ninety percent of items finish, not just the average.
4. Track the age of open items to get early warning of slow work.
5. Break cycle time into time in each state and target the longest waits first.

## Common questions

### Should we measure cycle time or lead time?

Both, if you can. Lead time shows what the customer experiences; cycle time shows how long the business takes once it starts. The gap between them shows how long work waits before it begins.

### Why not just use the average?

Averages hide slow outliers, which are often the cases that cause complaints. Percentiles show how long most items take and make the long tail visible.

### How often should cycle time be reviewed?

Monthly is usually enough for trends, with work item age checked more often, daily or weekly, so slow items can be moved before they finish late.
