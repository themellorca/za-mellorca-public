---
hub: discovery
record_id: DISC-225
slug: why-did-the-sales-forecast-change-tracing-it-back-to-deals
title: Why did the sales forecast change? Tracing the number back to deals
description: The forecast dropped R2 million since last week and nobody can say which deals moved. How to capture changes and explain every shift in minutes.
lead: The forecast dropped R2 million since last week and nobody can say which deals moved. How to capture changes and explain every shift in minutes.
category: Sales Operations & CRM
published_date: 2026-12-31
updated_date: 2026-12-31
eyebrow: Sales Operations & CRM
problem_domain: Sales Operations & CRM
problem_owner: Head of sales, supported by sales or revenue operations
budget_owner: Sales director or managing director
sources:
  - Create sales reports in the sales analytics suite | https://knowledge.hubspot.com/reports/create-sales-reports-with-the-sales-reports-analytics-tool
  - View a record | https://knowledge.hubspot.com/records/view-record-property-history
  - Removed or deprecated features in Dynamics 365 Sales | https://learn.microsoft.com/en-us/dynamics365/sales/deprecations-sales
related:
  - Opportunities remain open long after buyers go quiet | /discovery/why-dead-deals-stay-open-in-the-crm-and-distort-the-sales-forecast/
  - Territory changes leave open deals with owners who no longer cover them | /discovery/territory-changes-leave-open-deals-with-owners-who-no-longer-cover-them/
  - CRM automations that create follow-up tasks nobody owns | /discovery/crm-automations-create-follow-up-tasks-nobody-owns/
summary: The forecast dropped R2 million since last week and nobody can say which deals moved. How to capture changes and explain every shift in minutes.
layout: plain
---
A forecast change can be traced when two things are kept: a copy of the forecast on a fixed day each week, and a history of what changed on each deal in between. With both, the difference between two forecasts becomes a short list of deals. Without them, it becomes a debate.

Picture a Monday meeting at an engineering services firm. Last week the quarter stood at R11 million. Today it is R9 million. The sales director asks what happened. One salesperson thinks a mining client slipped to next quarter. Another remembers trimming a quote. Somebody has a screenshot. After forty minutes the group has explained about half the gap and moves on.

## The number has no memory

A CRM forecast is a calculation over the deals as they stand right now: their amounts, stages, close dates and categories. Change any of these and the total changes at once. The old total is gone unless something saved it.

So leaders see two numbers a week apart and no path between them. They ask for better forecast accuracy, or for a pipeline review template, or for the team to "keep the CRM up to date". What they need first is an explanation of movement. Accuracy cannot be improved while the reasons for change stay invisible.

## What a CRM can show

Several systems can reconstruct part of the story. HubSpot's documentation on its [sales analytics reports](https://knowledge.hubspot.com/reports/create-sales-reports-with-the-sales-reports-analytics-tool) describes a deal change history report covering changes to stages, amounts and close dates as well as newly created deals. It also describes a pipeline waterfall that sorts the difference between two periods into created, pushed, pulled, decreased, increased, lost and won. Those seven words are close to a complete vocabulary for why a forecast moves.

At the level of one record, HubSpot's [property history](https://knowledge.hubspot.com/records/view-record-property-history) shows previous values with the date, time and source of each change, for example a manual edit, an import or a workflow. The source matters. A close date moved by an automated rule tells a different story from one moved by the salesperson after a call.

These features should not be taken for granted. Microsoft's list of [removed and deprecated features in Dynamics 365 Sales](https://learn.microsoft.com/en-us/dynamics365/sales/deprecations-sales) records that forecast snapshots, with the related deal flow and trend charts, were deprecated from 30 June 2024, and points customers to a forecast API for a daily data sync instead. A business that relied on the built-in history had to start keeping its own. Check what your system keeps, on your plan, before assuming the past is there.

## Who should own the explanation

The head of sales owns the forecast and should be able to explain it. Sales operations, or whoever administers the CRM, owns the weekly copy and the report. The sales or managing director holds the budget.

Low CRM adoption is the common trigger. When salespeople update deals in a rush the night before a meeting, a week of real events lands as a single burst of edits, and the forecast appears to lurch. A missed quarter, a bank asking for projections or a new sales director will raise the same question. The habit itself is discussed in [why CRM updates happen only before forecast meetings](/discovery/why-crm-updates-happen-only-before-forecast-meetings/).

## What it costs

Leadership time goes on reconstructing events. Purchasing, hiring and cash plans rest on a figure whose movements nobody trusts. Repeated slippage on the same deal goes unnoticed because each move is seen in isolation. Coaching suffers too: a manager who cannot see that one person's deals are always pushed in the last week cannot help with it.

## Why the trail is missing

- **Only the present is stored in view.** The history may exist on each record, but nobody has put it into a report.
- **Edits carry no reason.** The system knows a date moved from March to May. It does not know why.
- **Changes happen elsewhere.** Adjustments made in a spreadsheet leave no trace in the deal, as described in [forecast category overrides made outside the CRM](/discovery/forecast-category-overrides-made-in-spreadsheets-outside-the-crm/).
- **Definitions drift.** If two people use a stage differently, a stage change is not evidence of anything.

## Building a forecast you can explain

**Freeze a copy.** On the same day and time each week, save every open deal for the current and next quarter with its amount, stage, close date, category and owner. A scheduled export into a dated file is sufficient.

**Compare the copies.** Match deals by their record number, never by name. Put each difference into one of the seven groups: created, won, lost, increased, decreased, pushed out, pulled in. The groups should add up exactly to the change in the total. If they do not, something was edited in a way the list has missed.

**Ask for a reason in two cases only.** When a close date moves to another quarter, or an amount changes by more than an agreed percentage, require a short choice: customer budget, customer timing, scope change, competitor, our delay, data correction. Asking for a reason on every edit will produce rubbish.

**Separate corrections from events.** Fixing a typing error is not a commercial change. Give it its own reason so that it can be filtered out.

**Open the meeting with movement.** Show last week's total, this week's total and the five largest changes between them. Discuss those deals and leave the rest.

**Watch repeat movers.** Count how many times each deal's close date has been pushed. A deal pushed three times deserves a harder conversation than a new one.

## Test your current position

- Could you name the deals behind last week's change in the forecast within ten minutes?
- Do you have a saved copy of the forecast from four weeks ago?
- Does your CRM show who or what changed a close date?
- How many open deals have had their close date moved more than twice?
- Are any forecast adjustments made outside the CRM?

## What good looks like

The weekly forecast arrives with its own explanation: opening figure, additions, losses, moves, closing figure. Each line opens to named deals. Reasons are recorded where they matter and nowhere else. The meeting spends its time on what to do next, and the finance team can see whether a drop is a lost deal or a late one.

## Where Mellorca fits

Mellorca sets up forecast copies, change reports and sensible reason fields in the CRM you already have, as part of [systems implementation and integration](/services/systems-implementation-integration/). Related reading on visibility and trusted numbers is under [data, reporting and visibility](/topics/data-reporting-and-visibility/).

## Practical next actions

1. Find out what deal history your CRM keeps, for which fields and for how long.
2. Schedule a weekly export of open deals with record number, amount, stage, close date and owner.
3. Compare the next two exports and sort the differences into the seven groups.
4. Add a short reason field that appears only when a close date changes quarter or an amount moves sharply.
5. Replace the first ten minutes of the forecast meeting with a review of the largest movements.
6. After a month, list deals pushed more than twice and decide whether they belong in the forecast.

## Common questions

### Will tracking changes feel like policing the sales team?

It can if every edit needs a justification. Limit reasons to changes that move the quarter, and use the results to discuss deals rather than to count edits.

### Can we do this with a spreadsheet?

Yes. Two dated exports and a lookup on the record number will produce the comparison. The weakness is that somebody must do it every week, so schedule or automate it once the format has settled.

### How far back should we keep forecast copies?

At least four full quarters is a sensible start, because it lets you compare the same point in different quarters. The files are small, so there is little reason to delete them sooner.

*Method note: the engineering firm and its figures are illustrative. Product behaviour is taken from the HubSpot and Microsoft pages cited and depends on your version and subscription.*
