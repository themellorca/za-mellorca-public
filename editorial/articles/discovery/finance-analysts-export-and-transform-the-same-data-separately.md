---
hub: discovery
record_id: DISC-134
slug: finance-analysts-export-and-transform-the-same-data-separately
title: Several finance analysts export and reshape the same ledger data every month
description: Three people pull the same ledger extract and clean it three ways, so management, budget and group reports disagree. Build the transformation once and share it.
lead: Three people pull the same ledger extract and clean it three ways, so management, budget and group reports disagree. Build the transformation once and share it.
category: Finance Close & Reconciliation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance Close & Reconciliation
problem_domain: Finance Close & Reconciliation
problem_owner: Finance manager or financial controller
budget_owner: CFO or financial director
sources:
  - An Overview of Dataflows Across Microsoft Power Platform and Dynamics 365 Products - Power Query | https://learn.microsoft.com/en-us/power-query/dataflows/overview-dataflows-across-power-platform-dynamics-365
  - Introduction to Semantic Models Across Workspaces - Power BI | https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-across-workspaces
related:
  - When each system maps the chart of accounts differently | /discovery/chart-of-account-mappings-differ-across-source-systems/
  - When group companies define the same report lines differently | /discovery/entity-reporting-definitions-differ-between-group-companies/
  - Month-end close tasks that live in personal checklists | /discovery/close-tasks-tracked-in-personal-checklists/
summary: Three people pull the same ledger extract and clean it three ways, so management, budget and group reports disagree. Build the transformation once and share it.
layout: plain
---
In a Johannesburg engineering group, three people in finance start each month the same way. The management accountant exports the trial balance and transaction detail from the ledger, removes intercompany lines, regroups accounts into the management pack layout and adds a column for division. The budget analyst exports the same ledger detail, maps accounts to budget lines in a slightly different way and adds a column for region. The group reporting accountant exports it a third time, applies the parent company's mapping and converts one subsidiary from US dollars. Each workbook is careful and each is defensible. When the three reports reach the executive meeting, operating expenses differ by a few hundred thousand rand between them, and the first half hour is spent explaining why.

Nobody made a mistake. Three people solved the same preparation problem three times, each with their own rules.

## The problem in plain language

Most finance reporting starts with the same raw material: ledger balances and transactions. Before that data can be used, it has to be cleaned, filtered, mapped and enriched. When each analyst does this preparation separately, in a personal workbook or query, the business pays for the same work several times and ends up with several versions of the truth. Small differences in which accounts are excluded, which exchange rate is used or when the extract was taken produce numbers that do not agree, and someone then has to reconcile reports that came from the same source.

## What finance leaders are actually trying to solve

Finance managers describe this as "our reports never tie to each other", "everyone has their own version of the trial balance" or "we spend the first day of the month just getting data ready". What they want is one prepared version of the ledger data that the management pack, the budget comparison and group reporting all start from, so that differences between reports reflect real differences in purpose, not differences in preparation.

## How shared data preparation works

Business intelligence vendors have documented this problem directly. Microsoft's [overview of dataflows in Power Query](https://learn.microsoft.com/en-us/power-query/dataflows/overview-dataflows-across-power-platform-dynamics-365) describes self-service data preparation that ingests, transforms and loads data, and that can be run on demand or on a schedule. It notes that when several solutions use the same transformed version of a table, the process to create that table is repeated, which increases load on the source system, consumes more resources and creates duplicate data with multiple points of failure. The recommended pattern is a single dataflow that computes the data once for all solutions, keeping the transformation logic in a central location rather than spread across many artefacts.

The same documentation set makes the point for the next layer up. Microsoft's [introduction to semantic models across workspaces](https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-across-workspaces) says it is important to establish standardised semantic models that can be the one source of truth, and that when expert modellers create and share them, report creators can start from them to build accurate reports with consistent data. Models can be promoted or certified so others know which are official. The tools named are one vendor's; the design principle applies whatever reporting tool a finance team uses, including well-built shared spreadsheets.

## Why this becomes urgent

The usual trigger is an ERP or accounting system change. When the ledger is replaced or upgraded, the export layout, account codes and dimension names change at once, and every analyst's personal routine breaks on the same day. The business discovers how many separate preparations exist only when all of them need rebuilding. Other triggers are a new reporting requirement, such as a lender covenant pack, that adds yet another export routine; the departure of an analyst whose workbook nobody else understands; and an auditor or board member asking why two reports show different figures for the same line.

## The economic consequence

The labour cost is the most obvious: the same export, filtering and mapping performed several times a month, plus the time spent reconciling the outputs. The decision cost is larger. When executives receive reports that disagree, they question all of them, keep their own numbers or delay decisions until finance explains the gap. The risk cost is hidden: every personal routine is a point where a changed account code or an expired formula can quietly change a reported number. The cost of rebuilding reports by hand is explored further in [the labour cost of rebuilding recurring reports](/impact/rebuilding-recurring-reports-by-hand-labour-cost/).

## The root cause

The root cause is that data preparation has never been treated as a shared asset. Each report was built by the person who needed it, starting from a raw export because that was the fastest route at the time. Mappings, exclusions and currency rules were decided inside individual workbooks and never written down in one place. There is no owner for the prepared data, so improvements made by one analyst never reach the others. The pattern is described more broadly in [why finance teams keep downloading and reformatting data](/patterns/why-finance-teams-keep-downloading-and-reformatting-data/).

## A practical intervention

Inventory the routines. List every recurring report that starts from a ledger export, who prepares it, which export it uses and which transformations are applied. Most finance teams find more routines than they expected.

Agree the common steps. Identify the transformations that all or most routines share: removing intercompany entries, mapping accounts to reporting lines, applying exchange rates, adding division or region. Agree one rule for each and record it in a short data dictionary, along the lines of [what a practical data dictionary looks like](/insights/what-a-practical-data-dictionary-looks-like/).

Build the preparation once. Implement the shared steps in one place, whether a scheduled query, a dataflow, a reporting database or a protected master workbook, connected to the ledger rather than to manual exports where the system allows.

Point every report at it. Rebuild the management pack, budget comparison and group report so they start from the shared prepared data and apply only their report-specific steps on top.

Give it an owner. Name one person responsible for the shared preparation, its documentation and its changes, so that a new account or an ERP upgrade is handled once.

## Diagnostic questions

- How many people in finance export ledger data each month, and how many of them apply similar mappings?
- When two of your reports show different figures for the same line, how long does it take to explain why?
- Is the account-to-reporting-line mapping written down anywhere other than inside a workbook?
- What would break if your ledger's account codes changed next month?
- Who would you ask if the prepared data looked wrong?

## What good looks like

Ledger data is extracted and prepared once, on a schedule, using documented rules. Management, budget and group reports all start from that prepared data and add only what is specific to them. Differences between reports can be explained by their purpose. One person owns the preparation layer, and a system change is absorbed in one place instead of breaking every analyst's routine.

## Where Mellorca fits

Mellorca helps finance teams inventory reporting routines, agree shared mapping rules and build a single prepared data layer connected to their accounting system, through [systems implementation and integration](/services/systems-implementation-integration/). More on this theme sits under our [data, reporting and visibility](/topics/data-reporting-and-visibility/) topic.

## Practical next actions

1. List every recurring finance report that starts from a ledger export, with its preparer and its transformations.
2. Mark the transformations that appear in more than one routine.
3. Agree a single rule for each shared transformation and write it in a short data dictionary.
4. Build the shared preparation in one place and connect it to the ledger where possible.
5. Rebuild one report at a time to start from the shared data, beginning with the management pack.
6. Name an owner for the shared preparation and make it the first thing tested in any system change.

## Common questions

### Does this mean analysts can no longer build their own reports?

No. Analysts still build the reports they need, but they start from the shared prepared data rather than a raw export. Their effort goes into analysis instead of repeating the same cleaning steps.

### Do we need a data warehouse to do this?

Not necessarily. A scheduled query, a dataflow in a reporting tool or a carefully controlled master workbook can serve a small or mid-sized finance team. The key is one preparation with one owner.

### What if different reports genuinely need different mappings?

Keep the common steps shared and document the report-specific mapping on top of them. Then any difference between reports is intentional and can be explained.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. The data preparation principles come from one vendor's documentation; other reporting and data tools offer similar features. No time savings are claimed.*
