---
hub: discovery
record_id: DISC-219
slug: sales-activity-metrics-that-reward-volume-instead-of-deal-progress
title: Sales activity metrics that reward volume instead of deal progress
description: Call and email counts rise while deals stand still. Define stage exit criteria, measure conversion and time in stage, and use activity data for coaching rather than as the target.
lead: Call and email counts rise while deals stand still. Define stage exit criteria, measure conversion and time in stage, and use activity data for coaching rather than as the target.
category: Sales Operations & CRM
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Sales Operations & CRM
problem_domain: Sales Operations & CRM
problem_owner: Sales operations or revenue operations lead, with sales managers
budget_owner: Chief revenue officer, sales director or COO
sources:
  - Define and track your sales goals | https://learn.microsoft.com/en-us/dynamics365/sales/goals-overview
  - Set up and manage object pipelines | https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines
related:
  - Sales pipeline stages mean different things to different teams | /discovery/sales-pipeline-stages-mean-different-things-to-different-teams/
  - Account managers cannot see how their customers actually use the product | /discovery/product-usage-signals-never-reach-account-teams/
  - Opportunities remain open long after buyers go quiet | /discovery/why-dead-deals-stay-open-in-the-crm-and-distort-the-sales-forecast/
summary: Call and email counts rise while deals stand still. Define stage exit criteria, measure conversion and time in stage, and use activity data for coaching rather than as the target.
layout: plain
---
The weekly sales dashboard at a Johannesburg logistics company looks healthy. Calls are up, emails sent are up, meetings logged are up, and every rep is above the activity target. Yet the number of deals moving from proposal to signed contract has not changed in two quarters. When the sales director listens to a sample of calls, many are thirty-second attempts logged to keep the count up, and several "meetings" are internal catch-ups recorded against a customer.

Nobody set out to game the numbers. The team was told that activity drives results, it was measured on activity, and it delivered activity.

## The problem in plain language

Activity metrics count what salespeople do: calls, emails, meetings, tasks closed. They are easy to capture in a CRM and easy to put on a leaderboard, which is why many teams start there. The trouble begins when the count becomes the target. Reps learn that ten short calls score better than one well-prepared conversation, that logging an email is faster than progressing a deal, and that a busy dashboard protects them in the weekly review.

Meanwhile the things that matter, such as a qualified need, a confirmed budget, access to the decision maker or an agreed next step, are not counted, because they are harder to record. The team is rewarded for motion and left to hope for progress.

## What sales leaders are actually trying to solve

Sales directors and revenue operations leads usually search for better sales KPIs, leading indicators or ways to improve conversion. The real question is how to measure progress in a way that rewards the work that moves deals forward, without abandoning activity data that is still useful for coaching.

## How CRM measurement shapes behaviour

CRM goal tools make the choice explicit. Microsoft's overview of [defining and tracking sales goals in Dynamics 365](https://learn.microsoft.com/en-us/dynamics365/sales/goals-overview) describes two kinds of goal metric. A count metric counts tracked items, such as the number of sales calls completed in a period. An amount metric is more flexible, and the documentation gives the example of counting only sales calls that lasted longer than five minutes rather than every call made. Rollup queries then decide which records count towards the goal. In other words, the system will measure whatever definition you give it; the quality of the measure is a design decision, not a default.

The same applies to deal progress. HubSpot's guide to [setting up and customising pipelines](https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines) explains that each deal stage carries a win probability used to weight the pipeline, and that conditional stage properties can be made required, so a record cannot be created in or moved into a stage until the required values are set. That gives a team a way to tie stage movement to evidence, such as a confirmed budget or a named decision maker, instead of to a rep's optimism.

Put together, these features show the alternative to raw activity counts: measure the movement of deals between well-defined stages, require evidence for each move, and treat activity as an input to understand rather than a score to maximise.

## Why this becomes urgent

The trigger is usually a gap between effort and results that leadership can no longer explain. Activity is high, pipeline value looks large, but revenue misses target. Other triggers include a new sales leader asking which reps are actually effective, a decision to introduce or change commission plans, and pressure to justify sales headcount. In South African businesses where sales teams also handle collections, account management or service queries, pure activity counts are even less meaningful, because many logged actions have nothing to do with new revenue.

## What it costs

The first cost is misdirected effort: rep time spent on low-value contacts that improve the count. The second is poor coaching, because managers see volume but not where deals stall. The third is customer annoyance, when prospects receive repeated, shallow contact. The fourth is distorted decisions about people; high-activity reps may be praised or retained while quieter reps who close larger deals are overlooked. The general cost of rewarding busy work is set out in [the cost of measuring activity instead of outcomes](/impact/measuring-activity-not-business-outcomes-rewarding-busy-work-value-cost/), and the same pattern in project reporting is covered in [project status that stays green because teams report activity](/discovery/project-status-stays-green-because-teams-report-activity-not-outcomes/).

## Root cause

The root cause is that activity is the easiest thing to measure, so it becomes the measure. Stage definitions are vague, so stage movement cannot be trusted as a signal, and leaders fall back on counting what reps do. Targets are then attached to those counts, which turns a diagnostic into an incentive. Without clear exit criteria for each stage, as discussed in [how to design CRM stages around real work](/insights/how-to-design-crm-stages-that-match-what-your-team-actually-does/), there is nothing better to measure.

## A practical intervention

Define what progress means first. For each stage, write the exit criteria a buyer must meet to move on, and record those criteria as required properties at the stage change. This makes stage movement a reliable signal.

Then shift the headline measures from activity to progress. Useful measures include stage-to-stage conversion rates, average time spent in each stage, the share of open deals with a dated next step agreed with the customer, and win rate by source and deal size. These measure what the customer has done, not just what the rep has done.

Keep activity, but change how it is used. Show activity per deal and per stage rather than as a total, and use it in coaching conversations to understand why a deal is stuck. If an activity measure remains a target, define it tightly, for example meetings held with a customer decision maker, rather than all meetings logged.

Finally, test any new measure for gaming before it goes on a leaderboard. Ask how a rep could raise the number without improving the outcome, and adjust the definition until the easy route and the useful route are the same.

## Diagnostic questions

- Which sales metrics are attached to targets or commission today, and are any of them pure activity counts?
- Do your stages have written exit criteria that the CRM checks when a deal moves?
- Can you report the conversion rate and average time for each stage?
- How many open deals have a dated next step agreed with the customer?
- When activity rose last quarter, did stage conversion rise with it?

## What good looks like

The weekly sales review starts with stage conversion and stalled deals, not call counts. Stage moves require evidence, so pipeline weighting means something. Activity data is still visible, but it is used to coach and diagnose. Reps know that a well-prepared conversation that advances a deal counts for more than a string of logged attempts, and the measures reflect that.

## Where Mellorca fits

Mellorca's [digital operations improvement](/services/digital-operations-improvement/) work helps sales teams define stage exit criteria, configure required stage properties and goal metrics, and build progress-focused dashboards from the CRM they already use. More on sales systems and reporting is collected under the [sales, CRM and customer operations topic](/topics/sales-and-customer-operations/).

## Practical next actions

1. List every sales metric currently tied to a target or commission and mark which are pure activity counts.
2. Write exit criteria for each pipeline stage and agree them with sales managers.
3. Configure the most important exit criteria as required properties when a deal enters each stage.
4. Build a report of stage-to-stage conversion and average time in stage for the last two quarters.
5. Replace at least one activity target with a progress measure, such as deals with a dated customer-agreed next step.
6. Review each new measure for gaming before publishing it on a dashboard or leaderboard.

## Common questions

### Should we stop tracking sales activity altogether?

No. Activity data is useful for coaching and for spotting stuck deals. The change is to stop treating total activity as the goal and to read it alongside deal progress.

### What is a good leading indicator if not activity?

Measures tied to buyer commitment work better, such as stage conversion rates and the share of deals with a next step the customer has agreed. They still move before revenue does, but they are harder to inflate.

### Will required stage properties make the CRM harder to use?

They add a small step at each stage change. Keeping the list to the few facts that truly define progress keeps the burden low and makes the pipeline more trustworthy.

*Method note: this article uses Microsoft Dynamics 365 and HubSpot documentation to show how goal metrics and stage properties can be defined. Product names illustrate a pattern and are not recommendations. The scenario is illustrative, and no conversion or productivity figures are claimed.*
