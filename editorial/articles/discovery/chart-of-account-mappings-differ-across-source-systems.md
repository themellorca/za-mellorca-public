---
hub: discovery
record_id: DISC-137
slug: chart-of-account-mappings-differ-across-source-systems
title: When each system maps the chart of accounts differently
description: Payroll, the POS and each subsidiary ledger code the same costs to different accounts, so group reports need hand-made fixes. How to own one mapping and test it every close.
lead: Payroll, the POS and each subsidiary ledger code the same costs to different accounts, so group reports need hand-made fixes. How to own one mapping and test it every close.
category: Finance Close & Reconciliation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance Close & Reconciliation
problem_domain: Finance Close & Reconciliation
problem_owner: Financial controller or group accountant
budget_owner: CFO or financial director
sources:
  - Consolidate data from multiple companies - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/finance-consolidated-company-reporting
  - Set up company consolidation - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/finance-consolidated-company-reporting-setup
related:
  - When group companies define the same report lines differently | /discovery/entity-reporting-definitions-differ-between-group-companies/
  - Several finance analysts export and reshape the same ledger data every month | /discovery/finance-analysts-export-and-transform-the-same-data-separately/
  - Accrual inputs arrive in a different format from every department | /discovery/accrual-inputs-arrive-in-a-different-format-from-every-department/
summary: Payroll, the POS and each subsidiary ledger code the same costs to different accounts, so group reports need hand-made fixes. How to own one mapping and test it every close.
layout: plain
---
A retail and franchising group in the Eastern Cape runs four companies. Two use one accounting package, one uses another, and the franchise company sits on a point-of-sale system that posts daily summaries into its ledger. Payroll is run on a separate payroll system that sends a journal file each month. All of it ends up in a group trial balance. In theory, staff costs should land on the same group line everywhere. In practice, one company posts training to staff costs and another to professional fees, the POS posts card fees to bank charges in one company and to cost of sales in another, and the payroll file still uses an account that was closed two years ago. The group accountant fixes these each month in a consolidation workbook, from memory.

The group does have a chart of accounts. What it does not have is a single, owned set of rules for how every system's accounts arrive in it.

## The problem in plain language

Whenever more than one system or entity feeds a set of financial reports, something has to translate their accounts into one structure. That translation might be a field on each account, a mapping table in an integration, or a lookup in a spreadsheet. When those mappings are set up at different times by different people, they drift. The same kind of cost lands on different lines depending on which system recorded it. Consolidated reports then need adjustments that only one person understands, and line-by-line comparisons between entities stop meaning anything.

## What finance leaders are actually trying to solve

Controllers and group accountants say "our subsidiaries code things differently", "the consolidation needs a page of manual adjustments" or "I cannot compare branch costs line by line". What they want is one place where every source account is mapped to the group chart, a test that catches unmapped or wrongly mapped accounts before reporting, and an owner who keeps it current as systems and entities change.

## How consolidation tools handle differing charts

Accounting software expects different charts of accounts and provides a mapping layer for them. Microsoft's guide to [consolidating data from multiple companies in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/finance-consolidated-company-reporting) states that you can consolidate across companies with different charts of accounts, and that the consolidated company's chart is independent of the business units' charts, which can differ from one another. Before consolidating, it recommends testing the data, because the system looks for differences between business units and the consolidated company, such as different account numbers or dimension codes, which should be corrected before the consolidation is run.

The companion guide on [setting up company consolidation](https://learn.microsoft.com/en-us/dynamics365/business-central/finance-consolidated-company-reporting-setup) explains the mechanism. For each posting account in each company, you specify the account in the consolidated company that its balance transfers to; this mapping is what allows companies with different charts to be consolidated. Debit and credit consolidation accounts can be set separately, accounts can be excluded, and if the fields are left blank the system assumes the account maps to the same number in the consolidated company. Dimension values can be mapped with a consolidation code. The documentation also notes that eliminating repeated transactions across companies remains a manual step. The design lesson is general: the mapping is data, it lives in each source, and a blank or stale field quietly sends balances to the wrong place.

## Why this becomes urgent

Audit findings are a common trigger: large, poorly documented consolidation adjustments, or entity figures in the group accounts that cannot be traced to the subsidiary ledgers. Other triggers include adding a new entity or a newly acquired business with its own chart; replacing payroll, POS or billing systems that post into the ledger; and a lender or investor asking for segment or entity-level reporting that exposes inconsistent coding.

## The economic consequence

The visible cost is the monthly time spent on manual consolidation adjustments and explaining them. The decision cost is that cost and margin comparisons between entities or branches become unreliable, so management may act on differences that are really coding differences. Audit effort rises when adjustments are large and undocumented. And key-person risk grows: if the group accountant who knows the corrections leaves, the group reports may change without anyone noticing. The related impact piece on [systems that define the same metric differently](/impact/systems-different-definitions-same-business-metric-conflicting-reports-cost/) describes the reporting side of that cost.

## The root cause

The root cause is that account mapping has no owner and no single home. Each entity's accountant maintained their own chart, each integration was configured by whoever implemented it, and nobody was responsible for checking that the pieces agreed. Mappings were set once at go-live and never reviewed when new accounts were opened. Corrections were made downstream, in the consolidation workbook, rather than upstream in the source, so the same errors return every month. The general principle of fixing data where it is created is covered in [how to decide which system owns which data](/insights/how-to-decide-which-system-owns-which-data/).

## A practical intervention

Build one mapping table. List every posting account in every entity and every integrated system, such as payroll, POS and billing, alongside the group account it should land on. For most groups this is a spreadsheet of a few hundred rows; the point is that it is the only one.

Agree the group definitions. For lines that cause most of the adjustments, such as staff costs, card fees and training, write a short definition of what belongs there so every entity codes the same way.

Fix mappings at the source. Update consolidation account fields, integration mapping tables and payroll journal templates to match the table, rather than correcting balances after the fact.

Test every close. Before consolidating, run a check for accounts with balances that are unmapped, mapped to closed accounts or mapped differently from the table. Treat failures as close tasks with an owner.

Control changes. Make opening a new account in any entity, or changing an integration, a step that includes updating the mapping table. Name one person as owner of the group chart and its mappings.

## Diagnostic questions

- How many manual adjustments does your consolidation need each month, and how many are reclassifications?
- Is there one document that shows where every source account lands in the group chart?
- When an entity opens a new account, who decides where it maps?
- Do payroll, POS or billing integrations post to accounts that are still active and correctly mapped?
- Could you compare staff costs between two entities line by line and trust the result?

## What good looks like

Every source account in every entity and integrated system maps to the group chart through one documented table. Mappings are maintained in the source systems, not corrected downstream. A pre-consolidation test catches gaps before reporting. One person owns the group chart and its mappings, and consolidation adjustments are limited to genuine eliminations and group-level entries.

## Where Mellorca fits

Mellorca helps finance teams build and test account mapping tables, align integration mappings with the group chart and set up pre-consolidation checks, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading sits under our [integration and disconnected systems](/topics/integration-and-disconnected-systems/) topic.

## Practical next actions

1. Export the chart of accounts from every entity and every system that posts into the ledger.
2. Build one mapping table showing where each source account lands in the group chart.
3. List last month's consolidation adjustments and trace each reclassification to a mapping gap.
4. Correct the mappings in the source systems and integrations, starting with the largest adjustments.
5. Add a pre-consolidation check for unmapped, closed or inconsistent accounts to every close.
6. Name an owner for the group chart and make mapping updates part of opening any new account.

## Common questions

### Should every entity use exactly the same chart of accounts?

It simplifies reporting, but it is not always practical when entities run different systems or have different local needs. A well-owned mapping table gives most of the benefit without forcing every ledger to change.

### Who should own the account mappings?

Usually the group accountant or financial controller who is responsible for consolidated reporting. Entity accountants propose changes, and the owner approves and updates the table.

### How often should mappings be reviewed?

Check them automatically at every close for gaps, and review them in full whenever an entity, system or integration is added or replaced.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. The consolidation and mapping features described come from one vendor's documentation; other accounting systems offer similar features. No time or cost figures are claimed.*
