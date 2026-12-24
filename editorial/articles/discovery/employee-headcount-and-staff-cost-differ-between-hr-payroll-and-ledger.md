---
hub: discovery
record_id: DISC-243
slug: employee-headcount-and-staff-cost-differ-between-hr-payroll-and-ledger
title: When HR, payroll and finance each hold a different version of the employee
description: Headcount, cost centres and tax details drift apart across HR, payroll and the ledger until reports cannot be reconciled. How to use one employee key and a monthly three-way tie-out.
lead: Headcount, cost centres and tax details drift apart across HR, payroll and the ledger until reports cannot be reconciled. How to use one employee key and a monthly three-way tie-out.
category: HR & Workforce Operations
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: HR & Workforce Operations
problem_domain: HR & Workforce Operations
problem_owner: Financial manager, working with the HR manager and payroll administrator
budget_owner: Financial director or CFO
sources:
  - Using Xero Tracking Categories - Payroll Help | https://simplepay.co.za/help/accounting/advanced-options/xero-tracking-categories
  - Pay As You Earn - South African Revenue Service | https://www.sars.gov.za/types-of-tax/pay-as-you-earn/
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
related:
  - Why benefit changes get typed into HR, payroll and the provider separately | /discovery/benefit-changes-keyed-separately-into-hr-payroll-and-provider-portals/
  - Why payroll keeps receiving late or incomplete employee changes | /discovery/payroll-receives-late-or-incomplete-employee-changes/
  - Employee onboarding leaves HR chasing every other department | /discovery/employee-onboarding-leaves-hr-chasing-multiple-departments/
summary: Headcount, cost centres and tax details drift apart across HR, payroll and the ledger until reports cannot be reconciled. How to use one employee key and a monthly three-way tie-out.
layout: plain
---
A retail group with twelve stores in Gauteng and the Free State prepares for a new HR system. As part of the data migration, the finance team is asked to confirm headcount and staff cost by store. HR's employee list shows 412 active staff. The payroll register for the same month shows 398 people paid. The general ledger shows salary costs for fourteen cost centres, two of which belong to stores that were merged last year. When the three lists are compared, the differences include staff on unpaid leave, three people who resigned but are still active in HR, two employees whose store code was changed in payroll but not in HR, and a regional manager whose salary is posted to a store that has closed. Each system is internally consistent. Together, they cannot answer a simple question.

## The problem in plain language

HR, payroll and finance each hold their own version of the employee. HR holds the person, their job and their manager. Payroll holds the pay, tax details and the pay point. Finance holds the cost, posted by cost centre from the payroll journal. These versions share some fields, such as employee number, department, location and status, but each is maintained separately. Small differences accumulate until headcount, staff cost and organisational reports disagree and nobody can say which is right.

The symptoms are month-end journals that need manual reallocation, management packs where headcount and cost per store do not reconcile, budget owners disputing staff costs posted to their cost centre, and a data migration that stalls because the source records disagree.

## What finance and HR leaders are actually trying to solve

Financial managers want staff cost posted to the right cost centre without manual journals, and a headcount number that agrees with the payroll register. HR managers want their system to be trusted as the record of who works where. Both want a regular, short check that shows where the three versions disagree before reports go to management, rather than a large clean-up every time a system changes.

## Where the versions diverge

The link between payroll and finance usually runs through a mapping that someone set up once. SimplePay's help article on [Xero tracking categories](https://simplepay.co.za/help/accounting/advanced-options/xero-tracking-categories) shows a typical arrangement: pay points in payroll are matched to tracking category options in the accounting system, so the payroll journal posts by cost centre or department. When stores merge, departments are renamed or a new cost centre is created in finance, the mapping must change too. If it does not, costs keep flowing to the old code, and HR's view of where someone works no longer matches where finance records their cost.

Some fields have external consequences. The SARS [PAYE page](https://www.sars.gov.za/types-of-tax/pay-as-you-earn/) states that valid employee income tax numbers are mandatory on employer reconciliations and that submissions without them may be rejected or delayed. If tax numbers are corrected in HR but not in payroll, or the other way round, the EMP501 reconciliation exposes it at the worst moment. The [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf) also requires a responsible party, in section 16, to take reasonably practicable steps to keep personal information complete, accurate, not misleading and updated where necessary. Three unreconciled copies of an employee record make that harder to demonstrate.

## Why this becomes urgent

A new HR system is the usual trigger. Migration requires one clean list, and building it exposes every difference between HR, payroll and finance. The new system will also feed payroll and finance in future, so the business must decide which version of each field wins. Getting this wrong at go-live means loading the old disagreements into the new system.

## The economic consequence

Finance spends time every month reallocating staff costs by journal and explaining variances. Management decisions about store profitability and staffing are made on cost figures that may sit in the wrong place. Leavers still active in HR may keep system access and benefits. Tax reconciliation errors take time to fix and can attract penalties. And during an HR system implementation, weeks can be lost reconciling source data that should have been reconciled monthly all along.

## The root cause

The root cause is that there is no common key and no regular reconciliation. Employee numbers may differ between systems, or be reused, so records cannot be matched reliably. Cost-centre mappings are maintained by whoever remembers. And nobody owns the comparison between the three versions, because each team checks only its own system. The pattern described in [why HR data differs between payroll, IT and operations](/patterns/why-hr-data-differs-between-payroll-it-and-operations/) covers giving each field an owner; this article focuses on the monthly tie-out between HR, payroll and the ledger that shows whether that ownership is working.

## A practical intervention

Agree one employee number used in every system, never reused, and make it the key for all matching.

Decide which system owns each shared field. Typically HR owns status, job, manager and location; payroll owns pay and tax details; finance owns the cost-centre list and the mapping from pay points or departments to cost centres.

Run a monthly three-way tie-out before management reporting. Compare HR's active list with the payroll register by employee number, and the payroll register with the ledger by cost centre. List every difference with a reason and an owner: leaver not processed, transfer not captured, mapping out of date.

Make cost-centre changes a controlled event. When finance creates, merges or closes a cost centre, update the payroll mapping and the HR location or department in the same week. The impact page on [the cost of a manual month-end close](/impact/manual-month-end-close-payroll-cost/) shows why these small reallocations add up. Where HR changes still fail to reach other systems, see [job changes updated in HR but not downstream](/discovery/job-changes-updated-in-hr-but-not-in-downstream-systems/).

## Diagnostic questions

- Does the same employee have the same number in HR, payroll and finance?
- Does HR's active headcount agree with the number of people paid last month, and can you explain the difference?
- How many manual journals were posted last month to reallocate staff costs?
- Who updates the payroll-to-ledger mapping when a cost centre changes?
- Which system will be the master for each shared field after the new HR system goes live?

## What good looks like

One employee number links every system. Each shared field has a named owner. A monthly tie-out compares HR, payroll and the ledger, and the list of differences is short, explained and owned. Staff costs post to the right cost centre without manual journals. When a new HR system is implemented, the migration starts from data that already agrees.

## Where Mellorca fits

Mellorca helps businesses design the employee key and field ownership, build the monthly tie-out between HR, payroll and finance, and plan the HR system migration so it starts from reconciled data, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading sits under our [data, reporting and visibility](/topics/data-reporting-and-visibility/) topic.

## Practical next actions

1. Export last month's HR active list, payroll register and payroll journal by cost centre.
2. Match HR and payroll by employee number and list every person who appears in only one.
3. Match the payroll journal to the ledger by cost centre and list costs posted to closed or merged cost centres.
4. Write down which system owns each shared field, including the cost-centre mapping.
5. Schedule a monthly tie-out before management reporting, with an owner for each type of difference.
6. Resolve all differences before loading data into a new HR system.

## Common questions

### Should HR headcount always equal the number of people paid?

Not exactly. Staff on unpaid leave or starting after cut-off create genuine differences. The goal is that every difference has a known reason, not that the numbers are identical.

### Who should run the monthly tie-out?

Finance often runs it because the ledger is the last step, but HR and payroll must resolve their own differences. A named owner and a fixed date before reporting matter more than which team runs it.

### Will a new HR system fix the differences automatically?

No. A new system will faithfully load whatever disagreements exist in the source data. Reconciling before migration is what makes the new system trustworthy.

*Method note: this article uses SARS employer guidance, the Protection of Personal Information Act and one South African payroll vendor's documentation to show where employee data in HR, payroll and finance diverges. Other payroll and accounting products work similarly, so check the documentation for the systems you use. The scenario is illustrative.*
