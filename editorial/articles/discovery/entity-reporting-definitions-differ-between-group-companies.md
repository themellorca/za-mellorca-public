---
hub: discovery
record_id: DISC-138
slug: entity-reporting-definitions-differ-between-group-companies
title: When group companies define the same report lines differently
description: Margin, revenue and headcount mean something different in every subsidiary, so group packs need days of manual adjustment. How to write a reporting dictionary and map each ledger to it.
lead: Margin, revenue and headcount mean something different in every subsidiary, so group packs need days of manual adjustment. How to write a reporting dictionary and map each ledger to it.
category: Finance Close & Reconciliation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance Close & Reconciliation
problem_domain: Finance Close & Reconciliation
problem_owner: Group financial manager or group financial controller
budget_owner: CFO
sources:
  - Plan your local chart of accounts - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/plan-local-chart-of-accounts
  - Consolidation account groups and additional consolidation accounts - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/budgeting/consolidation-account-groups-consolidation-accounts
  - IFRS - IFRS 10 Consolidated Financial Statements | https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/
related:
  - When each system maps the chart of accounts differently | /discovery/chart-of-account-mappings-differ-across-source-systems/
  - Several finance analysts export and reshape the same ledger data every month | /discovery/finance-analysts-export-and-transform-the-same-data-separately/
  - Month-end close depends on dozens of manual spreadsheet reconciliations | /discovery/month-end-close-depends-on-manual-spreadsheet-reconciliations/
summary: Margin, revenue and headcount mean something different in every subsidiary, so group packs need days of manual adjustment. How to write a reporting dictionary and map each ledger to it.
layout: plain
---
A Gauteng holding company owns four businesses: a manufacturer, a distribution company, a property company that owns the factory buildings, and a small engineering firm bought two years ago. Each one closes its own books and sends a monthly pack to group finance. On paper the packs look alike. In practice, "gross margin" in the manufacturer includes factory overheads, while the distributor reports it before warehouse costs. The engineering firm counts a sale when the job card is signed off, the others when the invoice is raised. "Headcount" means permanent staff in one company and everyone on the payroll, including temps, in another. Every month the group accountant spends two days adjusting numbers so the board pack can show the four businesses side by side, and every month a director asks why the margin comparison does not match what the managing directors told them.

Nobody in this group is doing anything wrong. Each business has a reasonable reporting habit of its own. The problem is that those habits were never agreed at group level, so the group cannot compare like with like without rebuilding the numbers by hand.

## The problem in plain language

When a business grows into more than one legal entity, each entity tends to keep the definitions it started with. The chart of accounts differs, the same line on a management report is built from different accounts, and operating measures such as margin, headcount, active customers or order intake are calculated in different ways. Each entity's report is internally consistent. The group report is not, because it adds together figures that were never defined the same way.

The visible symptoms are familiar to any group financial manager: manual adjustments between the entity packs and the consolidated pack, long reconciliations before board meetings, recurring debates about which number is right, and managing directors who no longer trust the group view of their own business.

## What finance leaders are actually trying to solve

Group finance teams rarely describe this as a definitions problem. They say "our subsidiaries report differently", "consolidation takes too long" or "we cannot compare our companies". What they want is one agreed set of reporting definitions that every entity uses, a chart of accounts that maps cleanly to the group view, and a monthly pack that can be produced without someone translating each subsidiary's numbers by hand.

## Evidence and system mechanism

Consolidation is a formal requirement for many groups. The IFRS Foundation's page on [IFRS 10 Consolidated Financial Statements](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/) explains that the standard sets out the requirements for preparing consolidated financial statements and makes control the basis for deciding which entities are consolidated. That covers the statutory accounts. Management reporting, with its operating measures and internal margins, sits on top of the same ledgers, and it is there that inconsistent definitions do the most damage.

Business software vendors document the design choice directly. Microsoft's guidance on [planning a local chart of accounts](https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/plan-local-chart-of-accounts) in Dynamics 365 Finance notes that many organisations aim for a single global chart of accounts because governance, maintenance and reporting are easier, while some entities need a local chart for statutory, accounting-standard, industry or company-specific reasons. It sets out the options: keep a global chart and meet local needs through local consolidation, a financial dimension, local accounts inside the global chart or mapping outside the system; or give an entity its own chart and maintain a mapping to the global chart for consolidation. It is frank about the weak option: mapping outside the system leaves no local reporting from the system and is prone to error when financial reports are created. The companion article on [consolidation account groups and additional consolidation accounts](https://learn.microsoft.com/en-us/dynamics365/finance/budgeting/consolidation-account-groups-consolidation-accounts) shows how a source account is assigned to a consolidation account, so that the mapping lives in the system rather than in a spreadsheet.

The same logic applies whatever accounting system a group uses. A mapping can only be maintained if someone has decided what each group line means, and that decision is a definition, not a software setting.

## Problem owner and why it becomes urgent

The owner is usually the group financial manager or group financial controller, with the CFO as budget owner. The trigger is entity growth. A second company is set up to hold property, a third is acquired, or the business opens an operation in a neighbouring country. Each new entity arrives with its own ledger, its own chart of accounts and its own reporting habits. Other triggers include a lender asking for covenant reporting by entity, an auditor questioning consolidation adjustments, a planned move to a shared ERP, and a board that starts comparing business units to decide where to invest.

## The economic consequence

The direct cost is finance time. Translating entity reports into a common format every month is skilled work, and it lands at the busiest point of the close. The indirect cost is worse. When margins are calculated differently, a group can invest in the business that only looks more profitable, or challenge a managing director over a gap that is really a definition difference. Intercompany balances that do not agree add more adjustments. And every manual translation step is a chance for error in the figures that go to the board, the bank and the auditors.

## The root cause

The root cause is that reporting definitions were never treated as group-owned data. Charts of accounts were inherited or set up by whoever implemented each system. Operating measures grew up inside each business, often in a spreadsheet that one person maintains. Nobody wrote down what "revenue", "gross margin" or "headcount" means for group purposes, so the consolidation team carries the definitions in their heads and applies them as adjustments. A related pattern, where different functions define revenue differently inside one company, is covered in [why sales, finance and operations define revenue differently](/discovery/sales-finance-and-operations-define-revenue-differently/). The entity version is harder, because the differences are built into separate ledgers.

## A practical intervention

Write a group reporting dictionary. List the twenty to forty lines and measures that appear in the board pack. For each, record a plain-language definition, the calculation, the accounts or source fields it draws from, and an owner. Settle the disputed ones, such as what counts as cost of sales, explicitly and in writing.

Map every entity's chart of accounts to the group lines. Decide, entity by entity, whether to move to a shared chart or keep a local chart with a maintained mapping. Put the mapping in the accounting or consolidation system where possible, not in a workbook beside it.

Standardise the operating measures at source. If headcount must include temporary staff, change how each payroll extract is produced, rather than adjusting the number afterwards. The guidance on [stopping teams creating their own versions of the truth](/insights/how-to-stop-teams-creating-their-own-versions-of-the-truth/) covers how to agree a single definition and make it stick.

Add a definitions check to onboarding a new entity. When a company is acquired or set up, mapping its accounts and measures to the dictionary should be part of the first ninety days, not an annual clean-up.

Track the adjustments that remain. Any manual adjustment between entity and group figures should be logged with a reason. A shrinking list shows the definitions are taking hold.

## Diagnostic questions

- Could two of your entity financial managers give the same definition of gross margin without checking?
- How many manual adjustments are made each month between the entity packs and the group pack?
- Is your account mapping for consolidation kept in the system, or in a spreadsheet one person maintains?
- When you last acquired or set up a company, how long did it take before its numbers were comparable with the rest of the group?
- Do your board members ever ask why an entity's figures differ from what its managing director reports?

## What good looks like

Every line in the group pack has a written definition and an owner. Each entity's accounts map to the group lines inside the system, and the mapping is reviewed when accounts are added. Operating measures are produced the same way in every business. New entities are mapped within their first few months. The consolidation team spends its time on analysis rather than translation, and directors argue about performance, not about definitions.

## Where Mellorca fits

Mellorca helps groups write their reporting dictionary, design the chart-of-accounts mapping and put it into the accounting and reporting systems they already run, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading is collected under our [data, reporting and visibility](/topics/data-reporting-and-visibility/) topic.

## Practical next actions

1. List every line and measure in the board pack and note which entities calculate it differently.
2. Agree a written group definition, calculation and owner for each line, starting with the most disputed.
3. Map each entity's chart of accounts to the group lines and decide where a shared chart would be simpler.
4. Move the consolidation mapping from spreadsheets into the accounting or consolidation system.
5. Log every manual adjustment between entity and group figures, with a reason, and review the log each quarter.
6. Make mapping to the group dictionary a standard step when a new entity joins the group.

## Common questions

### Do all group companies need to use the same chart of accounts?

Not always. A shared chart makes governance and reporting simpler, but some entities need local accounts for statutory or industry reasons. What matters is that every local account maps reliably to a group line.

### Is this only a problem for groups that report under IFRS?

No. The statutory consolidation is only part of it. Management reporting suffers just as much when entities calculate margins, headcount or customer measures in different ways.

### Who should own the group reporting definitions?

Group finance should own the dictionary, with each line assigned to a named person. Entity financial managers should agree the definitions before they are fixed, so they apply them rather than work around them.

*Method note: the group in this article is illustrative and not drawn from a specific client. The consolidation requirement is summarised from the IFRS Foundation's page on IFRS 10, and the chart-of-accounts options come from one ERP vendor's documentation; other systems offer comparable mapping features. No time or cost savings are claimed.*
