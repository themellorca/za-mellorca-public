---
hub: discovery
record_id: DISC-210
slug: forecast-category-overrides-made-in-spreadsheets-outside-the-crm
title: Forecast categories adjusted in a spreadsheet instead of the CRM
description: Managers apply judgement to commit and best-case calls in an exported workbook, so the CRM never learns. How to move overrides onto the deal with a reason.
lead: Managers apply judgement to commit and best-case calls in an exported workbook, so the CRM never learns. How to move overrides onto the deal with a reason.
category: Sales Operations & CRM
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Sales Operations & CRM
problem_domain: Sales Operations & CRM
problem_owner: Sales operations or revenue operations lead
budget_owner: Sales director or chief revenue officer
sources:
  - Capture forecast category for opportunity | https://learn.microsoft.com/en-us/dynamics365/sales/capture-forecast-category-opportunity
  - Set up the forecast tool | https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool
  - Use the forecast tool | https://knowledge.hubspot.com/forecast/use-the-forecast-tool
related:
  - Sales pipeline stages mean different things to different teams | /discovery/sales-pipeline-stages-mean-different-things-to-different-teams/
  - Partner-sourced deals tracked in a side spreadsheet instead of the CRM | /discovery/partner-sourced-deals-tracked-in-a-side-spreadsheet-not-the-crm/
  - Opportunities remain open long after buyers go quiet | /discovery/why-dead-deals-stay-open-in-the-crm-and-distort-the-sales-forecast/
summary: Managers apply judgement to commit and best-case calls in an exported workbook, so the CRM never learns. How to move overrides onto the deal with a reason.
layout: plain
---
Every second Monday, the sales manager of a software reseller in Pretoria exports open deals from the CRM into a workbook. In the CRM, each deal carries a forecast category that follows its stage. In the workbook, the manager moves deals between "commit", "best case" and "upside" columns based on what representatives say in the call: this one is definitely closing, that one has gone quiet, this customer's budget was cut. The adjusted workbook goes to the managing director and becomes the number the business plans against. The CRM is never updated. Three months later, nobody can say why a deal the CRM showed as "pipeline" appeared in the committed figure, or which judgement calls turned out to be right.

The manager is not doing anything wrong by applying judgement. The problem is where that judgement lives.

## The problem in plain language

A forecast category says how confident the business is that a deal will close in the period: typically pipeline, best case or committed. Most CRMs can set it automatically from the deal stage, and most let a person override it. When those overrides happen in a spreadsheet or slide instead of on the deal record, the CRM forecast and the forecast leadership actually uses drift apart. The CRM becomes a raw data source; the real forecast is a file that only one person maintains.

Symptoms include two different forecast numbers in the same meeting, a weekly export-and-edit ritual, managers who cannot explain last quarter's miss deal by deal, and representatives who no longer bother to update categories because "the manager changes them anyway".

## What sales leaders are actually trying to solve

Sales directors and revenue operations leads want a forecast they can defend. That means category judgements made by people who know the deals, recorded where they can be seen, with a reason, and comparable afterwards against what actually closed. They are not trying to remove human judgement; they are trying to keep it inside the system so it can be checked and learned from.

## How CRMs handle forecast categories

CRM vendors already support both automatic and manual categories. Microsoft's guide to [capturing the forecast category for an opportunity](https://learn.microsoft.com/en-us/dynamics365/sales/capture-forecast-category-opportunity) in Dynamics 365 Sales defines pipeline as early or stalled with low confidence, best case as progressing without commitment, committed as a verbal or contractual commitment, and omitted as excluded from forecast totals. It explains that the category decides which forecast column the opportunity contributes to, and warns users not to set won or lost by hand because that can produce inaccurate rollups.

HubSpot's guide to [setting up the forecast tool](https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool) describes mapping deal stages to forecast categories, with an option to update the category automatically when a deal changes stage. It also states that users can manually update the forecast category on an individual deal record. The companion guide to [using the forecast tool](https://knowledge.hubspot.com/forecast/use-the-forecast-tool) describes submitting a forecast for the month or quarter with a note, kept in a submission history.

In other words, the tools assume judgement will be applied and give it a place on the record. Spreadsheet adjustments usually exist not because the CRM cannot hold them, but because nobody designed how overrides should work.

## Why this becomes urgent

Low CRM adoption often makes the problem visible. When representatives stop updating deals, managers fill the gap in their own files, and the spreadsheet quietly becomes the system of record. Other triggers are a board or investor asking how forecast accuracy is tracked, a new sales manager inheriting a workbook nobody else understands, and a missed quarter that nobody can explain. The pattern overlaps with the one described in [why sales managers keep private spreadsheets beside the CRM](/discovery/why-sales-managers-keep-private-pipeline-spreadsheets-beside-the-crm/), but the specific gap here is that category decisions leave no trace on the deal.

## The economic consequence

A forecast that cannot be explained cannot be improved. Cash, hiring and stock decisions are made against a committed number whose basis is unknown. Manager time goes into the export-and-adjust ritual every week. Representatives lose a reason to keep categories current, which weakens the raw data further. And when a manager leaves, the judgement logic in their workbook leaves with them. The wider cost of forecasts based on hope rather than evidence is set out in [what optimistic forecasts cost a business](/impact/sales-forecasts-based-on-optimism-not-deal-evidence-unreliable-forecasting-cost/).

## The root cause

Three things usually combine. First, categories were mapped mechanically to stages, so the automatic value is often wrong and someone has to correct it. Second, the business never agreed what evidence justifies each category, so judgement varies by manager. Third, there is no field for the reason behind an override, so changing the category on the record feels like hiding information, and the spreadsheet seems more honest.

## A practical intervention

Write evidence rules for each category. For example: committed needs a confirmed budget, a named signatory and an agreed close date; best case needs a quote shared and a decision process understood. Keep the rules to one page.

Review the stage mapping. Check whether the automatic category for each stage matches the evidence rules. Where it rarely does, change the mapping rather than correcting deals one by one.

Move overrides onto the record. Let representatives and managers change the category on the deal, and add a short required reason field and an override flag so overrides can be filtered and reported.

Retire the workbook in steps. Run one forecast cycle with both, reconcile differences, then present only from the CRM view. Keep exporting for analysis if useful, but stop editing exports.

Look back each quarter. Compare overridden deals with outcomes. If manager overrides consistently beat the automatic category, update the rules; if they do not, tighten them.

## Diagnostic questions

- Does the forecast presented to leadership come from the CRM or from an edited export?
- Do you have written evidence rules for committed and best case?
- Can you list every deal whose category was changed by hand last quarter, and why?
- How often does the automatic category match what managers believe?
- Who maintains the forecast workbook, and what happens when they are away?

## What good looks like

Categories follow stages by default, and the mapping is reviewed when it stops matching reality. Overrides happen on the deal with a reason. Leadership sees one forecast, drawn from the CRM. Each quarter, the team checks which judgements proved right and adjusts the rules. The weekly ritual described in [why CRM updates happen only before forecast meetings](/discovery/why-crm-updates-happen-only-before-forecast-meetings/) fades because the record is already current.

## Where Mellorca fits

Mellorca helps sales teams write category evidence rules, reconfigure stage mapping and override fields, and move forecast reporting back into the CRM, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading sits under our [data, reporting and visibility](/topics/data-reporting-and-visibility/) topic.

## Practical next actions

1. Compare last month's leadership forecast with the CRM forecast and list the deals whose category differs.
2. Write one page of evidence rules for committed, best case and pipeline.
3. Review the stage-to-category mapping against those rules and adjust it.
4. Add an override flag and a required reason field to the deal record.
5. Run one forecast cycle from the CRM alongside the workbook, then present from the CRM only.
6. At quarter end, compare overridden deals with outcomes and update the rules.

## Common questions

### Should managers be allowed to override forecast categories at all?

Yes. Managers often know things the stage does not show. The point is to record the override on the deal with a reason, so it can be checked later.

### Is it wrong to export the forecast to a spreadsheet?

Exporting for analysis is fine. The problem starts when the exported file is edited and becomes the forecast leadership relies on, while the CRM stays unchanged.

### How do we know whether our category rules work?

Compare category at a fixed point in the quarter with what actually closed. If committed deals frequently slip, the evidence rules for committed need tightening.

*Method note: this article uses two CRM vendors' documentation to illustrate how forecast categories and overrides work. Other CRMs offer similar features. The scenario is illustrative and no accuracy figures are claimed.*
