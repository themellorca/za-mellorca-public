---
hub: insights
record_id: INS-261
slug: what-should-trigger-an-operational-alert
title: What Should Trigger an Operational Alert?
description: Too many alerts and people stop reading them; too few and problems reach customers first. A practical test for deciding which conditions deserve an alert, who gets it and how fast.
lead: Too many alerts and people stop reading them; too few and problems reach customers first. A practical test for deciding which conditions deserve an alert, who gets it and how fast.
category: Automation Governance
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Automation Governance
sources:
  - Google SRE monitoring ditributed system - sre golden signals | https://sre.google/sre-book/monitoring-distributed-systems/
  - Google SRE - Prometheus Alerting: Turn SLOs into Alerts | https://sre.google/workbook/alerting-on-slos/
related:
  - What Audit Trails Should Exist for Automated Decisions | /insights/what-audit-trails-should-exist-for-automated-decisions/
  - How to identify the handoffs that cause delays | /insights/how-to-find-which-handoffs-are-slowing-your-work-down/
  - What business processes need documentation first? | /insights/what-business-processes-need-documentation-first/
summary: Too many alerts and people stop reading them; too few and problems reach customers first. A practical test for deciding which conditions deserve an alert, who gets it and how fast.
layout: plain
---
A Gqeberha manufacturer's operations team received about 300 automated emails a day: integration warnings, low stock notices, job completion messages and system health reports. When the link between its order system and its production planning tool stopped working one Thursday, the warning email arrived on time. It sat unread among the others until Monday, by which point three days of orders had not been scheduled for production.

The problem was not a lack of alerting. It was that nothing distinguished the one alert that mattered from the hundreds that did not. Deciding what should trigger an alert is a design decision, and most businesses never make it explicitly. Alerts get added one at a time, each reasonable on its own, until the whole system is ignored.

## An alert is a request for action

The clearest definition comes from Google's site reliability engineering practice. Its chapter on [monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) sets a simple rule: every alert that interrupts a person should be actionable. It should require an urgent response, it should need human judgement rather than a routine reaction, and it should be about a new problem rather than one that has been seen and ignored many times before.

That rule translates well to business operations. If nobody needs to do anything when a message arrives, it is not an alert. It may be useful information, but it belongs in a report, a dashboard or a daily summary, not in someone's inbox or phone.

## Alert on symptoms the business feels

The same guidance recommends alerting on symptoms, what is broken from the user's point of view, rather than on every possible cause. In technical systems the symptoms are things like slow responses and errors. In business operations they look like this:

- Orders received but not confirmed within the expected time.
- Invoices that should have been sent today but were not.
- Customer requests older than the promised response time.
- Payments received but not matched to an account.
- An integration that has not delivered any records in a period when it normally would.

Alerting on symptoms catches problems regardless of their cause. A stalled order confirmation could be caused by an expired password, a supplier outage or a change in a form. One symptom alert catches all three; three cause alerts would miss the fourth cause nobody anticipated.

## A five-question test

For each candidate alert, ask:

1. **What would someone do when they receive it?** If you cannot name the action, it is not an alert.
2. **How soon must they act?** Within minutes, within hours, or by tomorrow? This sets the channel.
3. **Who is the right person?** A named role with the authority and access to act, not a distribution list.
4. **What happens if it is ignored for a day?** If the answer is "nothing much", it belongs in a daily report.
5. **How often will it fire?** An alert that fires daily will soon be ignored. Either fix the underlying cause or change the threshold.

## Match the channel to the urgency

Not every actionable condition needs an interruption. A practical tiering:

- **Immediate:** customers or money are affected now. Use a phone call, SMS or a messaging channel that someone watches during business hours, and agree what happens after hours.
- **Same day:** work is at risk but not yet failing. Use a shared queue or channel reviewed at set times.
- **Next review:** trends and housekeeping. Put them in a daily or weekly summary.

Our article on [notification tiers, recipients and channels](/insights/how-to-automate-notifications-without-creating-noise-tiers-recipients-and-channels/) expands on this structure.

## Set thresholds that balance noise and speed

Google's workbook chapter on [alerting on service level objectives](https://sre.google/workbook/alerting-on-slos/) describes four qualities to weigh: precision (how many alerts correspond to real problems), recall (how many real problems produce an alert), detection time (how fast the alert fires) and reset time (how long it keeps firing after the problem is over). Improving one often worsens another. A threshold that fires on the first failed record is fast but noisy; one that waits for an hour of failures is quiet but slow.

For business processes, a useful compromise is to alert on rates or counts over a short window rather than single events. "More than five orders unconfirmed for over thirty minutes" is better than "any order unconfirmed". For low-volume but critical processes, such as a monthly payroll export, a single failure may justify an immediate alert.

## Do not forget the silence

Some of the most important alerts are for things that did not happen. A nightly sync that did not run, a daily file that did not arrive, or a webhook that stopped sending will produce no errors at all. Set expectations for normal activity and alert when they are not met. Our piece on [how to know whether an automation actually ran](/insights/how-to-know-whether-an-automation-actually-ran/) covers these "heartbeat" checks.

## Every alert needs an owner and a response

An alert without an owner is a broadcast. For each alert, record who receives it, who covers when they are away, and what the first steps are. A short note attached to the alert, explaining what it means and where to look first, cuts response time dramatically, especially for someone covering who has not seen it before. Our guidance on [designing alerts for automation failures](/insights/how-to-design-alerts-for-automation-failures/) includes a template.

## Review alerts like any other process

Once a month, look at every alert that fired. Which led to action? Which were ignored? Which problems reached customers without an alert? Remove or retune alerts that never lead to action, and add alerts for the problems you discovered the hard way. Over time, this review keeps the alert set small and trusted.

## What the manufacturer changed

The manufacturer moved all informational messages into one daily summary email. It kept eleven true alerts, each tied to a symptom such as "orders received but not scheduled within two hours" or "no records from the order integration in the last hour during working time". Each alert had a named owner and a backup, and the urgent ones went to a messaging group the production planner watched. The next integration failure was spotted within an hour and fixed before lunch.

## Practical next actions

1. Export a week of automated alerts and messages and count how many led to someone taking action.
2. Move every message that did not need action into a daily or weekly summary.
3. For your most important processes, write symptom-based alert conditions, including conditions for expected activity that does not happen.
4. Assign each remaining alert a named owner, a backup, a channel matched to its urgency and a short first-response note.
5. Replace single-event triggers with counts or rates over a short window where volume allows.
6. Hold a monthly alert review to remove noisy alerts and add ones for problems customers found first.
