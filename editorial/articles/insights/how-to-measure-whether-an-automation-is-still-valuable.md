---
hub: insights
record_id: INS-171
slug: how-to-measure-whether-an-automation-is-still-valuable
title: How to Measure Whether an Automation Is Still Valuable
description: An automation that saved hours at launch can quietly become a cost. Five measures, from volume and handling time to exception rates and running costs, that show whether it still earns its place.
lead: An automation that saved hours at launch can quietly become a cost. Five measures, from volume and handling time to exception rates and running costs, that show whether it still earns its place.
category: Automation
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Automation
sources:
  - Google SRE - What is Toil in SRE: Understanding Its Impact | https://sre.google/sre-book/eliminating-toil/
  - Google SRE monitoring ditributed system - sre golden signals | https://sre.google/sre-book/monitoring-distributed-systems/
  - Handle transient faults recommendation for Power Platform workloads - Power Platform | https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/handle-transient-faults
related:
  - How to Version and Change Live Automations Safely | /insights/how-to-version-and-change-live-automations-safely/
  - How to choose the first workflow to automate | /insights/how-to-choose-the-first-workflow-to-automate/
  - Why automating a broken process makes the problem worse | /insights/why-automating-a-broken-process-makes-the-problem-worse/
summary: An automation that saved hours at launch can quietly become a cost. Five measures, from volume and handling time to exception rates and running costs, that show whether it still earns its place.
layout: plain
---
Automations are usually justified once, at the start. Someone estimates the hours saved, the platform subscription is approved, and the automation goes live. Nobody revisits the estimate. Two years later the business has changed: the product line that drove most of the volume has been discontinued, a new system does part of the work natively, and the team spends an afternoon a week fixing records the automation gets wrong. The automation still runs, so everyone assumes it is still helping.

Measuring ongoing value is not complicated, but it has to be done deliberately, because a running automation produces activity whether or not it produces value.

## Go back to what it was supposed to remove

Most automations are built to remove a kind of work that Google's Site Reliability Engineering book calls toil. In its chapter on [eliminating toil](https://sre.google/sre-book/eliminating-toil/), it describes toil as work that is manual, repetitive, automatable, tactical, without enduring value, and that scales with growth. That definition is a useful yardstick for reviewing an automation. Ask whether the work it was meant to remove has gone, or whether it has simply moved somewhere else, for example from data entry into correcting the automation's output.

If your original business case is on file, use it. If not, reconstruct it in one paragraph: what work existed before, how often it happened, and who did it. Our guide to [calculating the real cost of a repetitive task](/insights/how-to-calculate-the-real-cost-of-a-repetitive-task/) gives a method.

## Measure 1: volume that still flows through it

Count the successful runs per month over the last six to twelve months, and compare with the volume at launch. Falling volume is not automatically bad, but an automation handling a handful of cases a month while needing regular attention is a candidate for simplification or retirement. Rising volume can make an automation more valuable, but it can also push it towards platform limits and higher running costs.

## Measure 2: human time still attached to it

This is the measure most often missed. Ask the people who work alongside the automation how much time they spend checking its output, correcting records, rerunning failed items and answering questions it creates. Even a rough weekly estimate is informative. An automation that saves ten hours of capture but creates four hours of correction is still worthwhile, but its real value is six hours, not ten.

## Measure 3: failure and exception rate

Look at run history for the proportion of runs that fail, are retried, or end in a manual exception. Google's chapter on [monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) lists errors among its four golden signals and notes that failures can be explicit, can be a success response with the wrong content, or can be a response that is too slow to be useful. The same applies to business automations: a run that "succeeds" but produces the wrong invoice belongs in the error count.

Microsoft's guidance on [handling transient faults](https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/handle-transient-faults) adds a useful nuance. An occasional transient failure and retry is expected and does not indicate a problem, but regular and increasing numbers of retries are often an indicator of a problem that may cause a failure. A rising trend matters more than any single month.

## Measure 4: running cost

Add up what the automation costs to run: its share of the platform subscription, per-task or per-operation charges, any premium connectors, any AI or API usage, and the time spent maintaining it. Usage-based pricing means costs can grow silently with volume or with a loop that runs more often than intended. Our piece on [monitoring automation costs before small charges become a budget problem](/insights/how-to-monitor-automation-costs-before-small-charges-become-a-budget-problem/) describes how to keep this visible.

## Measure 5: business outcome

Finally, check the outcome the automation exists to support. If it sends payment reminders, are debtor days lower than before it existed? If it routes enquiries, is first response time better? If it builds a report, does anyone still read the report? Outcome measures are noisier than run counts because many factors affect them, but they guard against an automation that works perfectly on a task nobody needs any more.

Also confirm it is actually running when expected. A scheduled automation that has silently stopped looks, in a value review, like one that is doing nothing wrong. Our article on [knowing whether an automation actually ran](/insights/how-to-know-whether-an-automation-actually-ran/) covers the checks.

## Separate the automation from the process around it

A poor result in a value review does not always mean the automation is at fault. Sometimes the automation is doing exactly what it was designed to do, but the process around it has drifted. Consider a hypothetical distributor whose order-confirmation automation shows a rising exception rate. On inspection, the exceptions come from a new sales channel that captures orders without account numbers. The fix is at the point of capture, not in the automation. Before deciding to rebuild or retire, trace the largest category of exceptions back to its source and ask whether fixing the input would restore the value.

## Put the measures on one page

For each automation, a one-page review can show: monthly successful runs, estimated hours of manual work avoided, hours of human time still attached, failure and exception rate, monthly running cost, and the outcome indicator. Review high-value or high-cost automations quarterly and the rest annually.

Then make a decision for each one:

- **Keep** if value clearly exceeds cost and failures are stable.
- **Improve** if value is real but exception handling or correction time is eating into it.
- **Simplify** if it handles more cases or more steps than the business now needs.
- **Retire** if the work it removes has largely disappeared or another system now does it.

Recording the decision, even when it is "keep", matters. It gives the next reviewer a baseline and stops the same debate from starting from nothing each year. Our piece on [what makes an automation worth building](/insights/what-makes-an-automation-worth-building/) uses similar criteria at the start of an automation's life.

## Practical next actions

1. List your automations and identify the five with the highest volume or running cost.
2. For each, pull six to twelve months of run history and calculate monthly successful runs and the failure and retry trend.
3. Ask the people who work alongside each automation to estimate weekly time spent checking and correcting its output.
4. Add up the full monthly running cost, including usage-based charges and maintenance time.
5. Record a keep, improve, simplify or retire decision for each one and set the next review date.
