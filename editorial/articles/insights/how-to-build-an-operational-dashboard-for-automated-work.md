---
hub: insights
record_id: INS-223
slug: how-to-build-an-operational-dashboard-for-automated-work
title: How to Build an Operational Dashboard for Automated Work
description: When work is done by automations, managers lose the visual cues of a busy desk or a growing pile. How to build a dashboard that shows whether automated work is flowing, stuck or failing, using a handful of measures that lead to action.
lead: When work is done by automations, managers lose the visual cues of a busy desk or a growing pile. How to build a dashboard that shows whether automated work is flowing, stuck or failing, using a handful of measures that lead to action.
category: Reporting and Dashboards
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Reporting and Dashboards
sources:
  - Google SRE monitoring ditributed system - sre golden signals | https://sre.google/sre-book/monitoring-distributed-systems/
  - The Kanban Guide - May 2025 (latest) - Kanban Guides | https://kanbanguides.org/english/
related:
  - How to Stop Building Reports by Hand Every Week | /insights/how-to-stop-building-reports-by-hand-every-week/
  - Why more dashboards do not automatically create better decisions | /insights/why-more-dashboards-do-not-automatically-create-better-decisions/
  - Why documentation is part of the system | /insights/why-documentation-is-part-of-the-business-system-not-an-add-on/
summary: When work is done by automations, managers lose the visual cues of a busy desk or a growing pile. How to build a dashboard that shows whether automated work is flowing, stuck or failing, using a handful of measures that lead to action.
layout: plain
---
When people do the work, managers can see it. There is a pile of invoices on a desk, a queue of customers, a whiteboard of jobs. When automations do the work, those cues disappear. Invoices are captured, orders are routed, reminders are sent, and none of it is visible unless someone builds a way to see it.

Most automation platforms provide run histories: lists of when each flow ran and whether it succeeded. Those are useful to builders but say little to an operations manager about whether the business's work is flowing. An operational dashboard bridges that gap.

## Start with the questions it must answer

A good dashboard answers a small number of questions at a glance:

- Is the automated work flowing at the normal rate?
- Is anything stuck or waiting longer than it should?
- Are failures or exceptions rising?
- Are the outcomes, such as orders shipped or invoices paid, on track?

Google's Site Reliability Engineering book, in its chapter on [monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/), says dashboards should answer basic questions about a service. It distinguishes symptoms (what is broken) from causes (why), and recommends that monitoring be kept simple, predictable and reliable. A dashboard that tries to show everything answers nothing.

## Borrow the golden signals

The same chapter proposes four golden signals for user-facing systems: latency, traffic, errors and saturation. They translate well to automated business work:

- **Traffic becomes volume:** how many orders, invoices or requests entered the process today compared with a normal day.
- **Latency becomes time:** how long items take to move through the process, ideally shown as the time within which most items finish rather than an average.
- **Errors become failures and exceptions:** how many items failed, and how many were passed to people for handling.
- **Saturation becomes backlog:** how many items are waiting, and whether queues for human review are growing.

## Add flow measures

The [Kanban Guide](https://kanbanguides.org/english/) defines a set of flow measures that complement the golden signals: work in progress, the number of items started but not finished; throughput, the number finished per unit of time; work item age, the time since an unfinished item started; and cycle time, the time from start to finish. Work item age is particularly valuable for automated work, because a stuck item does not complain. A list of the oldest unfinished items, with their age, is often the single most useful panel on the dashboard.

## Layout for a smaller business

For each important automated process, one row or tile is enough:

1. **Today's volume** versus the typical range for the day of the week.
2. **Items in progress** and the oldest item's age.
3. **Failures and exceptions** in the last twenty-four hours, with a trend line.
4. **Human review queue** size and oldest item.
5. **Outcome measure**, such as invoices posted or orders dispatched, against target.

Use colour sparingly: green for normal, amber for outside the usual range, red for needs action today. Make each figure clickable through to the list of items behind it, so that a manager can move from noticing to acting in one step.

## Where the data comes from

The best source is usually the business systems, not the automation platform. Volume and outcome come from the CRM, accounting or order system. Failures come from the automation platform's run history or error log. Items in progress and their age come from status fields and timestamps in the system of record. If those fields do not exist, adding them is often the most valuable step, because they make the work visible regardless of the dashboard.

Agree what normal looks like before you set colours. Look at a few months of history for each measure and note the usual range by day of the week and time of month, since month-end and public holidays change the pattern for most South African businesses. Thresholds based on real ranges produce far fewer false alarms than round numbers chosen on the day the dashboard is built.

## An illustration

Consider a hypothetical Kimberley building supplies merchant that automated order capture from its website, credit checks and dispatch notes. Its operations manager had no way to see the flow except by asking staff. A simple dashboard built in its reporting tool showed, for each of three processes, daily volume, items in progress, the oldest item, failures and the human review queue. In its first week it revealed eleven orders that had been sitting in the credit check for over two days because a rule was waiting for a field the website no longer sent. Nobody had noticed, because the automation had not failed; it had simply stopped moving those orders.

## Keep it alive

A dashboard nobody looks at is decoration. Put it where the team already looks, review it in a short daily or weekly stand-up, and give each panel an owner who acts when it turns amber or red. Remove panels that never lead to action. Our articles on [deciding what should be on an operations dashboard](/insights/how-to-decide-what-should-be-on-an-operations-dashboard/) and [what to monitor in an automated business process](/insights/what-should-you-monitor-in-an-automated-business-process/) cover the selection in more depth. More is collected under our [data, reporting and visibility topic](/topics/data-reporting-and-visibility/), and our [managed digital operations service](/services/managed-digital-operations/) includes dashboards like this as standard.

## Practical next actions

1. Choose the three to five automated processes that matter most to customers and cash flow.
2. For each, define volume, items in progress, oldest item age, failures, review queue and one outcome measure.
3. Check that the systems of record hold the status fields and timestamps needed, and add them where missing.
4. Build a single page with one row per process, simple colour thresholds and click-through to item lists.
5. Review the dashboard in a regular team stand-up and remove panels that never prompt action.

## Common questions

### Can we use the automation platform's own monitoring instead?

It is useful for builders and for diagnosing failures, but it usually shows runs rather than business work. An operational dashboard should show items, ages and outcomes from the business's point of view.

### How often should the dashboard refresh?

It should match how quickly someone would act. For order and payment flows, hourly or near real-time helps; for back-office processes, a few times a day is usually enough.

### What is the single most useful measure to start with?

The age of the oldest unfinished item in each process. It reveals stuck work that would otherwise stay hidden, even when nothing has technically failed.
