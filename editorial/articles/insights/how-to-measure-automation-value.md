---
hub: insights
record_id: INS-267
slug: how-to-measure-automation-value
title: How to Measure Automation Value
description: Time saved is only one part of what an automation is worth. A method for setting a baseline, counting successful runs, valuing error reduction and speed, and subtracting the running costs people forget.
lead: Time saved is only one part of what an automation is worth. A method for setting a baseline, counting successful runs, valuing error reduction and speed, and subtracting the running costs people forget.
category: Automation
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Automation
sources:
  - How to set performance metrics for your service | https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service
  - Measuring cost per transaction | https://www.gov.uk/service-manual/measuring-success/measuring-cost-per-transaction
  - Automation CoE Strategy - Power Automate | https://learn.microsoft.com/en-us/power-automate/guidance/automation-coe/strategy
related:
  - How to Monitor Automation Costs | /insights/how-to-monitor-automation-costs-before-small-charges-become-a-budget-problem/
  - Why automating a broken process makes the problem worse | /insights/why-automating-a-broken-process-makes-the-problem-worse/
  - Why Managed Automation Is Different From Building Automation | /insights/why-managed-automation-is-different-from-building-automation/
summary: Time saved is only one part of what an automation is worth. A method for setting a baseline, counting successful runs, valuing error reduction and speed, and subtracting the running costs people forget.
layout: plain
---
When a business automates a task, the first figure anyone quotes is time saved. "The invoice reminders used to take Thandi four hours a week, now they take none." That is a good start, but it is rarely the whole value and sometimes not even the main part. An automation can also reduce errors, shorten the time customers wait, make work more predictable and free a skilled person for work that matters more. It also has costs that continue after it goes live.

Measuring automation value properly matters for two decisions: whether to build the next automation, and whether to keep paying for the ones you already have. This article covers the first measurement, done around the time an automation is built and launched. Our companion piece on [whether an automation is still valuable](/insights/how-to-measure-whether-an-automation-is-still-valuable/) covers the later review.

## Capture a baseline before you build

Value is a difference between before and after, so the "before" has to be recorded while it still exists. Once a manual process is replaced, nobody can remember accurately how long it took or how often it went wrong. Before building, record for the process you plan to automate:

- how many times it happens per week or month;
- how long each instance takes, including waiting, checking and follow-up, not just keying;
- how often it goes wrong, and what a mistake costs to correct;
- how long the customer or next team waits from trigger to completion;
- who does it, and what their time costs.

The UK government's service manual on [setting performance metrics](https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service) makes the same point for public services: establish how the service currently performs across all channels and judge changes against that baseline. Two weeks of honest counts is usually enough for a small business.

## Count successful runs, not runs

An automation that runs 1,000 times a month but fails or needs manual correction 150 times has not saved 1,000 instances of work. It has saved 850, and added the effort of noticing and fixing 150 failures. Value calculations should be based on runs that completed correctly without human intervention.

Most automation platforms record run history, including failures. Use it. If yours does not, that is a monitoring gap worth closing anyway: our article on [knowing whether an automation actually ran](/insights/how-to-know-whether-an-automation-actually-ran/) explains what to check.

## Value the five kinds of benefit separately

Lumping everything into "hours saved" hides where the value comes from. Measure each kind on its own line.

### 1. Time released

Successful runs multiplied by the manual time per instance, minus any time people still spend on the task (reviewing outputs, handling exceptions). Be honest about whether the released time is actually used for something else. Time released from a person who still has to be paid for the same hours is capacity, not a cash saving. It is valuable only if it is redirected to work that matters, or if it avoids a hire you would otherwise make.

### 2. Errors avoided

Compare the baseline error rate with the rate after launch, and multiply the difference by the cost of correcting an error. For tasks such as capturing bank details, quoting prices or calculating commission, this can be worth more than the time saved.

### 3. Speed

If a quote now goes out in ten minutes instead of a day, the value is not the labour; it is the deals won because you replied first, or the cash collected sooner. Measure elapsed time from trigger to completion and, where you can, link it to an outcome such as conversion rate or debtor days.

### 4. Consistency and control

Some automations are built to make sure something always happens: a compliance reminder, an approval step, a record created in the right system. The value is reduced risk. It is hard to price, so describe it plainly and, where possible, count incidents before and after.

### 5. Dependency reduced

If only one person knew how to do the task, automating it reduces key-person risk. Note it as a benefit even if you do not put a rand figure on it.

## Subtract the full running cost

An automation is not free after it is built. Include platform subscriptions and per-run charges, any paid connectors, the time spent monitoring and fixing failures, and the time spent updating it when connected systems change. Microsoft's guidance for an [automation centre of excellence](https://learn.microsoft.com/en-us/power-automate/guidance/automation-coe/strategy) lists consistent benefits realisation, including tracking return on investment such as time saved, alongside governance and repeatable error handling as core responsibilities. The point for a smaller business is the same: someone has to own both sides of the ledger.

The UK service manual's approach to [cost per transaction](https://www.gov.uk/service-manual/measuring-success/measuring-cost-per-transaction) is a useful discipline here. It divides the total cost of providing a service, including staff, IT systems and shared overheads, by the number of completed transactions. Calculating the cost per completed instance before and after automation gives a single comparable number that includes the running costs people tend to forget.

## A hypothetical example

Consider a hypothetical Durban freight-forwarding agency that automated the creation of shipment files from booking emails. The baseline showed about 600 bookings a month, 12 minutes each to set up, and roughly one in twenty with a keying error that caused a delay at the port.

After launch, 540 of the 600 bookings a month were set up correctly with no intervention. The remaining 60 needed a person, taking about 15 minutes each because of the extra checking. Time released was about 105 hours a month, not the 120 originally quoted. The bigger gain was errors: keying mistakes fell to a handful a month, and each port delay avoided saved demurrage charges and an awkward client call. Against that, the agency paid a platform subscription and spent about six hours a month monitoring and adjusting the automation. Shown line by line, the case was strong, and it was believable because it did not overclaim.

## Report value in a way people trust

Overstated value damages trust in every future automation proposal. Show the baseline, the assumptions and the running costs. Separate cash savings from capacity released. Review the numbers after three months against what was forecast, and say openly where the forecast was wrong. If you are building a pipeline of automation ideas, our [business automation](/services/business-automation/) service uses this method to compare candidates, and you can find related reading under [AI and automation](/topics/ai-and-automation/).

## Practical next actions

1. Before building any automation, record volume, time per instance, error rate, elapsed time and cost for the manual process.
2. After launch, count only successful runs that needed no human correction, and track the rest separately.
3. Value time released, errors avoided, speed, consistency and reduced dependency on separate lines.
4. Subtract subscription, per-run, monitoring and maintenance costs to get net value.
5. Calculate cost per completed instance before and after so the comparison includes everything.
6. Review the actual figures against the forecast after three months and adjust future estimates accordingly.

## Common questions

### Is time saved the same as money saved?

Not usually. Unless the released time avoids a hire, reduces overtime or is redirected to revenue-earning work, it is capacity rather than cash, so report the two separately.

### What if we never recorded a baseline?

Reconstruct one from system timestamps, old emails or a short sample of the manual method if it can still be run. Label it as an estimate so readers know how much weight it can bear.

### How often should automation value be measured?

Measure at launch and again after about three months, then review at least once a year or whenever connected systems or volumes change significantly.
