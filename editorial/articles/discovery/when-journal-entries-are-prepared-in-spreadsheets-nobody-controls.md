---
hub: discovery
record_id: DISC-128
slug: when-journal-entries-are-prepared-in-spreadsheets-nobody-controls
title: When journal entries are prepared in spreadsheets nobody controls
description: Accruals, allocations and corrections are calculated in personal workbooks and pasted or uploaded into the ledger. Why that weakens the close, what an auditor sees, and how to bring journals back under control.
lead: Accruals, allocations and corrections are calculated in personal workbooks and pasted or uploaded into the ledger. Why that weakens the close, what an auditor sees, and how to bring journals back under control.
category: Finance Close & Reconciliation
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Finance Close & Reconciliation
problem_domain: Finance Close & Reconciliation
problem_owner: Financial controller or finance operations lead
budget_owner: CFO
sources:
  - Working with general journals to post directly to G/L - Business Central | https://learn.microsoft.com/dynamics365/business-central/ui-work-general-journals
  - Approve or reject documents in workflows - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows
related:
  - Finance waits for operational teams to email the final numbers | /discovery/finance-waits-for-operations-to-email-the-final-numbers/
  - Firewall rules pile up until nobody can explain why they exist | /discovery/firewall-rules-pile-up-until-nobody-can-explain-them/
  - Human exception queues grow faster than automated throughput | /discovery/human-exception-queues-grow-faster-than-automated-throughput/
summary: Accruals, allocations and corrections are calculated in personal workbooks and pasted or uploaded into the ledger. Why that weakens the close, what an auditor sees, and how to bring journals back under control.
layout: plain
---
A Johannesburg property group has grown from two companies to seven in three years. At each month end, an accountant opens a workbook called "accruals final v3", updates the numbers for each entity, and pastes the totals into the general journal. The management fee allocation lives in another workbook, built by a colleague who left last year. The auditors select twenty journal entries for testing. For eleven of them, the finance team cannot show who checked the calculation, which version of the workbook produced the number, or why the account split changed from the previous month.

## The problem in plain language

Most transactions reach the ledger through documents such as invoices, receipts and payroll runs. The rest arrive as manual journal entries: accruals, prepayments, allocations, intercompany charges, reclassifications and corrections. In many businesses the real work behind these journals happens outside the accounting system, in spreadsheets kept on personal drives or shared folders. The ledger records only the final figures. The calculation, the assumptions, the reviewer and the reason sit somewhere else, or nowhere. The spreadsheet has no access control, no history that anyone checks and no link to the journal it produced.

## What the buyer is actually trying to solve

The financial controller looking into this wants three things. Fewer manual journals in total. For those that remain, a clear record of who prepared them, who approved them and what evidence supports them. And a close that does not depend on one person's workbook. When the business adds entities, the controller also needs a way to run the same journals across companies without copying a spreadsheet seven times.

## Evidence and system mechanism

### Accounting systems already provide controlled journal features

Microsoft's guidance on [working with general journals in Business Central](https://learn.microsoft.com/dynamics365/business-central/ui-work-general-journals) describes recurring journals for entries posted regularly with few changes, such as rent, subscriptions and accruals, with fixed, variable, balance and automatic reversing methods. Allocation keys split recurring amounts across accounts and dimensions, which covers many calculations that businesses keep in spreadsheets. The same page describes a background error check that flags issues in a journal batch before posting, and the ability to add links to journal lines, such as supporting files, which carry through to the posted entries and give an auditor a direct route to the evidence.

### Approval can be enforced before posting

Business Central's documentation on [approval workflows](https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows) explains that when a record is sent for approval, its status moves to pending approval and it stays locked for processing until all required approvers have approved it. Approval users can be given amount limits, and approver hierarchies route larger amounts upward. Requests can be delegated when an approver is away. The general journals page also notes a restriction: allocation accounts cannot be used in journal batches that have an approval workflow for creating lines, so the design needs some thought.

### Posted entries are fixed; journal lines are not

The same general journal guidance notes that information in a journal is temporary and can be changed until it is posted, after which it is transferred to entries that cannot be changed, only reversed or corrected. This is the control point. Whatever happens before posting, including how the figures were built, needs its own evidence, because the ledger will not hold it.

## Why this becomes urgent

Entity growth is the common trigger. Each new company adds its own accruals, intercompany charges and allocations, and the spreadsheet approach scales by copying files. Other triggers are an audit finding on journal entry testing, the departure of the person who built the key workbooks, a restatement caused by a formula error, and a lender or investor asking for faster and more reliable monthly reporting.

## Economic consequence

Uncontrolled journals cost time at every close, because figures have to be rebuilt and checked by hand. Errors that reach the ledger distort management accounts and can lead to wrong pricing, bonus or funding decisions. Audit fees rise when the auditor cannot rely on controls and has to test more entries in detail. Restatements damage credibility with banks and shareholders. And the business carries key-person risk: when the workbook author leaves, the knowledge of how the numbers are built goes with them.

## Root cause

- **Calculations outside the system.** Accruals and allocations were never set up as recurring or allocation journals, so they are rebuilt monthly in spreadsheets.
- **No approval step for manual journals.** Journals post on the preparer's authority alone, or approval happens by email with no link to the entry.
- **Evidence not attached.** Supporting workbooks are not linked to the journal, so the trail breaks at posting.
- **No inventory of recurring manual journals.** Nobody has listed which journals are posted every month, by whom and from which file.
- **Entity growth by copying.** New companies inherit a copy of the old workbook rather than a shared, controlled setup.

## What good looks like

The finance team has a list of every recurring manual journal, with an owner and a source. Regular entries such as accruals and allocations run as recurring journals in the accounting system, with reversal handled automatically. Journals above an agreed amount, or to sensitive accounts, go through an approval workflow and cannot post until approved. Every manual journal carries a link to its supporting calculation, stored in a controlled location with version history. Any spreadsheet that remains is treated as a controlled tool, with an owner, a check of its formulas and a record of changes. New entities are set up from the same templates.

This connects to [month-end close depending on manual spreadsheet reconciliations](/discovery/month-end-close-depends-on-manual-spreadsheet-reconciliations/), which covers balance checks rather than the journals themselves, and to [spreadsheet extracts becoming the reporting system](/discovery/how-spreadsheet-extracts-quietly-become-the-reporting-system/). It also matters for [audit evidence that can be reproduced from the source system](/discovery/why-audit-evidence-must-be-reproducible-from-the-source-system/).

## Diagnostic questions

- How many manual journals were posted last month, and how many started in a spreadsheet?
- For a journal chosen at random, can you show who approved it and the calculation behind it?
- Which recurring entries could run as recurring or allocation journals in the system?
- Who owns each workbook that feeds the ledger, and what happens if they leave?
- How are journals set up for a newly added entity?

## Practical next actions

1. Build an inventory of manual journals posted over the last three months, with preparer, frequency, amount and source file.
2. Move stable accruals, prepayments and allocations into recurring and allocation journals in the accounting system.
3. Switch on an approval workflow for manual journals above an agreed threshold or to sensitive accounts, with amount limits per approver.
4. Require a link to the supporting calculation on every manual journal line before it can be submitted.
5. Move any remaining workbooks into a controlled location with version history and a named owner.
6. Create standard journal templates for new entities so growth does not mean copying spreadsheets.

## Where Mellorca fits

Mellorca helps finance teams inventory manual journals, move recurring entries into the accounting system and set up approval and evidence controls that hold up at audit. This work sits within [digital operations improvement](/services/digital-operations-improvement/), often starting with a review of the last quarter's journals.

## Method note

This article uses Business Central documentation as an example of journal, recurring entry and approval features. Other accounting systems offer similar controls with different names and limits. It does not set an approval threshold, which depends on the business and its auditors. The opening example is illustrative.
