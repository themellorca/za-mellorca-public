---
hub: insights
record_id: INS-272
slug: how-to-turn-operational-data-into-management-decisions
title: How to Turn Operational Data Into Management Decisions
description: Most management packs describe what happened but never say what to do about it. A method for linking each operational measure to a named decision, a threshold and an owner.
lead: Most management packs describe what happened but never say what to do about it. A method for linking each operational measure to a named decision, a threshold and an owner.
category: Reporting and Decision-Making
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Reporting and Decision-Making
sources:
  - How to set performance metrics for your service | https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service
  - Implementing a data quality action plan | https://www.gov.uk/government/publications/implementing-a-data-quality-action-plan/data-quality-action-plan-implementation-guide
related:
  - Why Exception Reporting Is Often More Useful Than Another Dashboard | /insights/why-exception-reporting-is-often-more-useful-than-another-dashboard/
  - How to Create Visibility Without Micromanaging People | /insights/how-to-create-visibility-without-micromanaging-people/
  - How to decide what should be on an operations dashboard | /insights/how-to-decide-what-should-be-on-an-operations-dashboard/
summary: Most management packs describe what happened but never say what to do about it. A method for linking each operational measure to a named decision, a threshold and an owner.
layout: plain
---
The monthly management meeting at a Gauteng facilities services company followed the same script for two years. The operations manager presented thirty slides of job volumes, response times, technician utilisation and customer complaints. The directors asked questions, nodded, and moved on to the next agenda item. Asked afterwards what had changed as a result of the figures, nobody could name a single decision. The data was accurate, the slides were tidy, and the meeting was a ritual.

This is common in small and mid-sized businesses that have invested in systems and reporting. Getting the numbers is no longer the hard part. The hard part is making them change what managers do. That requires deliberately connecting each measure to a decision someone is responsible for making.

## Start from decisions, not from data

Most reporting is built from the bottom up: what can the systems produce? The result is a pack shaped by whatever fields happen to exist. A more useful approach works top-down. List the recurring decisions management actually makes, then ask which information would change each one.

For a typical service or distribution business, the list is shorter than people expect:

- Do we need more capacity, or can we absorb the work with the people we have?
- Which customers or contracts are becoming unprofitable to serve?
- Where should we spend next quarter's improvement budget?
- Is a recent change working, or should we reverse it?
- Which supplier, team or process needs management attention this month?

Each of these decisions needs specific evidence. Capacity decisions need workload trends and backlog age, not total jobs completed. Profitability decisions need cost to serve by customer, not revenue alone. If a measure in your current pack does not feed any decision on the list, it is a candidate for removal or for moving to a team-level view. Our article on [why more dashboards do not automatically create better decisions](/insights/why-more-dashboards-do-not-automatically-create-better-decisions/) explains why piling up measures dilutes attention.

## Keep the headline set small

The UK Government Digital Service gives a useful discipline in its guidance on [how to set performance metrics for a service](https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service). It recommends starting from the purpose of the service, choosing three or four key indicators that answer whether the service is working, and using more detailed metrics at team level. It also says analysis needs to be timely and help you take action, and that performance should be measured continuously rather than in snapshots.

The same holds for a business. Directors should see a handful of measures tied to the business's purpose. Operational teams can see many more. When everything is on the directors' pack, nothing stands out.

## Give every measure a threshold and a response

A number without a threshold invites discussion rather than action. For each headline measure, agree three things in advance:

- **The normal range.** Based on a baseline from recent months, what level is expected?
- **The trigger.** At what point does the number require a decision? For example, backlog older than ten working days exceeding fifty jobs.
- **The default response.** What will happen if the trigger is hit, unless someone argues otherwise? Approve overtime, pause new contract intake, escalate to the supplier.

Writing down the default response in advance is the step most businesses skip, and it is the one that converts reporting into decisions. It removes the need to debate from scratch each month and makes it obvious when a measure has crossed a line. It also exposes measures nobody can attach a response to, which usually means they are interesting but not decision-relevant.

## Show trends and segments, not just totals

A single monthly total hides most of what matters. Turnaround time that averages three days may conceal a large group of jobs taking ten. Revenue that holds steady may hide one large client declining and several small ones growing. The GOV.UK guidance recommends setting a baseline, tracking trends over time and segmenting data so that averages do not hide differences that need different responses.

In practice, every headline measure should be shown as a trend over at least six periods, with the threshold drawn on it, and broken down by whatever dimension most often explains a change: region, team, customer type or product line. Our piece on [designing leading indicators](/insights/how-to-design-leading-indicators-instead-of-only-lagging-reports/) covers how to add measures that warn of problems before they show up in financial results.

## Record the decision, not just the discussion

Management meetings often end with "let's keep an eye on it". That is not a decision. A simple decision log, kept with the reporting pack, changes the dynamic. For each item, record what the data showed, what was decided, who owns the action, and when the result will be reviewed. At the next meeting, start with the log: did the action happen, and did the measure move?

The log also builds an organisational memory. When a measure crosses a threshold again in six months, the team can see what was tried last time and whether it worked. Over a year, it becomes the most useful management document the business has.

## Check the data before you trust it

Decisions built on unreliable figures do more harm than decisions made on instinct, because they carry false confidence. Before a measure is promoted to the management pack, someone should confirm how it is calculated, which system it comes from, and what known gaps exist. If two reports show different figures for the same thing, resolve that first. Our article on [what to do when teams disagree about the numbers](/insights/what-to-do-when-teams-disagree-about-the-numbers/) describes how. The UK government's [data quality action plan guide](https://www.gov.uk/government/publications/implementing-a-data-quality-action-plan/data-quality-action-plan-implementation-guide) makes a related point: focus quality checks on the fields that matter most to the data's main purpose, set realistic thresholds rather than demanding perfection, and fix causes at source so problems do not recur.

## A hypothetical example

Consider a hypothetical KwaZulu-Natal logistics firm with twelve trucks. Its management pack listed deliveries completed, fuel spend and revenue. The directors rebuilt it around three decisions: whether to add a vehicle, whether to reprice two large contracts, and where to focus driver training. The new pack showed delivery volume per vehicle against a capacity threshold, cost to serve per contract against margin, and failed deliveries by route and driver. Within two months, the data supported a decision to reprice one contract and to change a route schedule rather than buy a thirteenth truck. The figures had been in the systems all along. What changed was that each one now pointed to a decision.

For more on how reporting, data and visibility connect across a business, see our [data, reporting and visibility](/topics/data-reporting-and-visibility/) topic page. If you want help rebuilding a management pack around decisions, our [digital operations improvement](/services/digital-operations-improvement/) service covers this work.

## Practical next actions

1. List the five to eight recurring decisions your management team makes each month or quarter.
2. For each decision, name the one or two measures that would change it, and remove or demote measures that feed no decision.
3. Agree a normal range, a trigger and a default response for each headline measure.
4. Show every headline measure as a trend with its threshold, broken down by the dimension that most often explains change.
5. Start a decision log and open each management meeting by reviewing last month's actions.
6. Confirm the calculation and source of each headline measure before it enters the management pack.

## Common questions

### How many measures should a management pack contain?

For the directors' view, a handful is usually enough: three to eight measures tied to real decisions. Teams can track many more at their own level, and the detail can sit behind the headline figures for anyone who needs it.

### What if we cannot agree on a threshold?

Start with a provisional threshold based on recent performance and review it after three months. A threshold that is roughly right and used is more valuable than a perfect one that is still being debated.

### Do we need new software to do this?

Usually not at first. Most of the change is in deciding what to measure and what to do about it. Once the decisions and thresholds are stable, automating the pack from the systems you already use becomes worthwhile.
