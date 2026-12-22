---
hub: insights
record_id: INS-246
slug: how-to-reduce-spreadsheet-based-reconciliation
title: How to Reduce Spreadsheet-Based Reconciliation
description: Many finance and operations teams spend days each month matching one system's figures against another in spreadsheets. How to find which reconciliations exist only because systems disagree, remove their causes, and automate the matching that remains.
lead: Many finance and operations teams spend days each month matching one system's figures against another in spreadsheets. How to find which reconciliations exist only because systems disagree, remove their causes, and automate the matching that remains.
category: Process Improvement
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Process Improvement
sources:
  - Horror Stories - European Spreadsheet Risk Interest Group | https://eusprig.org/research-info/horror-stories/
  - Reconcile bank accounts - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/bank-how-reconcile-bank-accounts-separately
related:
  - How to Find Steps That Exist Only Because the System Is Bad | /insights/how-to-find-steps-that-exist-only-because-the-system-is-bad/
  - How to Find High-Volume Low-Value Work | /insights/how-to-find-high-volume-low-value-work/
  - How to Reduce Unnecessary Approvals | /insights/how-to-reduce-unnecessary-approvals/
summary: Many finance and operations teams spend days each month matching one system's figures against another in spreadsheets. How to find which reconciliations exist only because systems disagree, remove their causes, and automate the matching that remains.
layout: plain
---
At month-end in many businesses, someone exports figures from one system, exports the same figures from another, pastes both into a spreadsheet and starts matching. Sales in the CRM against invoices in accounting. Stock in the warehouse system against stock in the ledger. Payments in the bank against receipts in the books. Payroll hours against time records. Differences are investigated one by one, explained in a comments column and carried forward.

Some reconciliation is a genuine control and should continue. But much of it exists only because two systems that should agree do not, and the spreadsheet has become the place where the business quietly absorbs that disagreement.

## Why spreadsheet reconciliation is risky

Spreadsheets are flexible, which is why they are used, and fragile, which is why they are risky. The European Spreadsheet Risks Interest Group maintains a collection of [spreadsheet horror stories](https://eusprig.org/research-info/horror-stories/) drawn from public reports, covering formula errors, copy-and-paste mistakes, hidden rows and software limits. One widely reported case involved a public health body whose use of an old spreadsheet format with a row limit led to thousands of positive test results going unreported. Reconciliation spreadsheets are especially exposed, because they are rebuilt from fresh exports every month, often by one person, under deadline pressure.

They also hide cost. A reconciliation that takes two days a month is nearly a month of someone's year, spent explaining differences rather than preventing them.

## Step one: list every reconciliation

Ask finance and operations to list every regular reconciliation they perform: what is compared, how often, how long it takes, who does it and what typically causes differences. Many businesses are surprised by the total. Include the informal ones, such as a sales administrator checking that every won deal has an invoice.

## Step two: classify each one

For each reconciliation, ask why it exists:

- **External control.** Comparing your records with an independent outside source, such as bank statements or supplier statements. These should stay, but can often be automated.
- **Internal disagreement.** Comparing two of your own systems that should hold the same facts. These are symptoms of missing integration, duplicate capture or unclear ownership.
- **Legacy habit.** A check introduced after an old problem that no longer occurs. These can often be stopped.

## Step three: remove the causes of internal disagreement

For each internal reconciliation, look at the differences from the last three months and group them by cause. Typical causes include the same transaction captured separately in two systems, timing differences because one system updates later, missing records because an integration failed, and different rules, such as one system recognising a sale at order and another at delivery. Each cause has a structural fix: capture once and integrate, align cut-off times, monitor the integration, or agree a single definition. As causes are removed, the reconciliation shrinks and can eventually stop.

## Step four: automate the external matching

External reconciliations, especially bank reconciliation, are well supported by modern accounting systems. Microsoft's documentation on [reconciling bank accounts in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/bank-how-reconcile-bank-accounts-separately) describes importing bank statements, matching statement lines to ledger entries automatically using matching rules, matching the remainder manually, and transferring unmatched lines such as bank charges to a journal so they can be posted and matched. It also explains that unmatched lines must be resolved before posting, and warns against posting directly to the bank's general ledger account because that breaks the link reconciliation depends on. Most accounting packages used in South Africa offer comparable bank feeds and matching rules.

The principle is to let the system match the routine items and leave people to investigate genuine exceptions, inside the system rather than in a spreadsheet.

## Step five: move what remains out of spreadsheets

Where a reconciliation must remain and the system cannot do it, consider a standard report that compares the two sources automatically and lists only the differences. A report built once and checked is far safer than a spreadsheet rebuilt monthly.

Where a spreadsheet genuinely has to stay for a while, reduce its risk. Keep one master template rather than a fresh file each month, lock the formula cells, record the source and export time of each data set on the sheet, add control totals that must agree with the source systems, and have a second person review the differences before sign-off. These steps do not remove the work, but they make errors much less likely to slip through unnoticed.

## An illustration

Consider a hypothetical eMalahleni engineering supplies company whose finance team spent about five days a month on eight reconciliations. Classification showed two external controls (bank and supplier statements), four internal disagreements (CRM orders against invoices, warehouse stock against ledger stock, delivery notes against invoices, rebates against credit notes) and two legacy checks nobody could justify. The company stopped the legacy checks, connected the CRM and warehouse system to accounting so orders and stock movements were captured once, enabled bank feeds and matching rules, and built a report listing delivery notes without invoices. Within two quarters, month-end reconciliation took a day and a half.

Our articles on [why manual reconciliation keeps coming back](/insights/why-manual-reconciliation-keeps-coming-back/) and [when a spreadsheet becomes infrastructure](/insights/when-a-spreadsheet-is-a-useful-tool-and-when-it-becomes-infrastructure/) explore the causes further. More is under our [finance and revenue operations topic](/topics/finance-and-revenue-operations/), and our [business automation service](/services/business-automation/) helps replace spreadsheet matching with integrated processes.

## Practical next actions

1. List every regular reconciliation with its sources, frequency, time taken and owner.
2. Classify each as an external control, an internal disagreement or a legacy habit.
3. Stop legacy checks that no longer serve a purpose, with the agreement of the finance lead.
4. Group the differences in each internal reconciliation by cause and fix those causes structurally.
5. Enable bank feeds and matching rules, and replace remaining spreadsheets with standard exception reports.

## Common questions

### Will auditors accept fewer reconciliations?

Auditors care that controls are effective. Removing a reconciliation because its cause has been eliminated, while keeping external controls such as bank reconciliation, generally strengthens the control environment rather than weakening it.

### Is automated matching reliable?

For routine items with clear references, usually yes, and it is more consistent than manual matching. Review the matching rules periodically and check a sample of automatic matches.

### What if we cannot integrate the two systems?

Align cut-off times and definitions, and build a standard exception report. That alone often removes most of the spreadsheet work, even without a full integration.
