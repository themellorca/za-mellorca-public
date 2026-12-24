---
hub: discovery
record_id: DISC-129
slug: close-tasks-tracked-in-personal-checklists
title: Month-end close tasks that live in personal checklists
description: When every person in finance keeps a private month-end list, nobody can see the whole close and absences cause missed steps. How to build one shared, sequenced close plan.
lead: When every person in finance keeps a private month-end list, nobody can see the whole close and absences cause missed steps. How to build one shared, sequenced close plan.
category: Finance Close & Reconciliation
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Finance Close & Reconciliation
problem_domain: Finance Close & Reconciliation
problem_owner: Financial controller or finance manager
budget_owner: CFO or financial director
sources:
  - Overview of Tasks to Close Accounting Periods - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/year-how-complete-period-end-processes
  - Close Years and Periods - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/year-close-years-periods
related:
  - Finance waits for operational teams to email the final numbers | /discovery/finance-waits-for-operations-to-email-the-final-numbers/
  - When journal entries are prepared in spreadsheets nobody controls | /discovery/when-journal-entries-are-prepared-in-spreadsheets-nobody-controls/
  - Why revenue leakage only shows up at month-end reconciliation | /discovery/why-revenue-leakage-only-shows-up-at-month-end-reconciliation/
summary: When every person in finance keeps a private month-end list, nobody can see the whole close and absences cause missed steps. How to build one shared, sequenced close plan.
layout: plain
---
The accountant at a Durban manufacturing business keeps her month-end list in a notebook. The bookkeeper has his on a sticky note on the side of his monitor, and the payroll administrator keeps hers in a spreadsheet on her laptop. Each list works for its owner. Nobody, including the financial manager, can see all three at once, so on the fourth working day she walks around the office asking who has finished what. When the payroll administrator is off sick in January, the wages accrual is missed and the management accounts have to be reissued.

Close tasks tracked in personal checklists are one of the quietest risks in a finance team. Nothing is visibly broken until someone is absent, someone new joins, or the business changes its accounting system.

## What the problem looks like

Each person who contributes to the close has a private record of what they do. The records differ in detail and format. Some tasks appear on two lists and are done twice; others appear on none because they were added after someone left. Dependencies are implicit: the bookkeeper knows not to run the debtors reconciliation until the bank has been allocated, but that sequence is written nowhere. The financial manager has no reliable way to know how close the team is to finishing, so status is gathered by asking.

A buyer searching for help rarely names this directly. They search for a "month-end close checklist template" or "how to speed up month-end". The template is a reasonable start, but what they are really trying to solve is visibility and continuity: one shared list, owned and sequenced, that does not depend on who is in the office.

## What the accounting system expects of the close

Accounting software publishers document the close as a set of distinct tasks across modules. Microsoft's [overview of tasks to close accounting periods in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/year-how-complete-period-end-processes) notes that the system does not force you to close periods, then lists optional period-end activities grouped by area: general ledger tasks such as setting posting periods and posting recurring journals, sales and receivables tasks including reconciling receivables to the general ledger, purchases and payables tasks including running aged payables and reconciling to the ledger, fixed asset postings, intercompany transactions and tax statements.

The companion page on [closing years and periods](https://learn.microsoft.com/en-us/dynamics365/business-central/year-close-years-periods) adds that closing a fiscal year does not by itself prevent further posting, and that posting date restrictions are what control when entries can be posted. It also lists exchange rate updates, cost allocations, pre-closing reports to verify balances, and closing statements as typical steps.

Two points follow for any business, whatever its software. The close is a cross-functional sequence that spans several modules and people, so it needs a shared plan. And the system will not stop a team from skipping a step: the controls that matter, such as locking the period once it is done, have to be set deliberately as a task on the list.

## Why it becomes urgent

An ERP or accounting system change is the most common trigger. The old personal lists refer to reports, menus and workarounds that no longer exist. Implementation partners ask for the close process so they can configure the new system, and the business discovers it has never written it down in one place. Other triggers include a key person leaving, an audit finding about late or reversed journals, and a growing number of entities or branches that each need their own close.

## The economic consequence

The cost shows up in three ways. First, time: status meetings, chasing, and rework when a task is missed. Second, quality: management accounts that are reissued, or worse, accepted with an error that surfaces months later. Third, continuity: the close slows sharply whenever the person who holds a list is away, which ties the timing of financial information to leave schedules. The related labour cost is described in [the payroll cost of a slow, spreadsheet-heavy month-end](/impact/manual-month-end-close-payroll-cost/).

## Root causes

- **The close grew by accretion.** Tasks were added as the business grew, each by the person who needed it, and nobody consolidated them.
- **Ownership is assumed, not assigned.** Tasks belong to whoever has always done them, which works until that person moves on.
- **Dependencies are tacit.** The order matters, but it lives in experience rather than in the list.
- **There is no definition of done.** A reconciliation is "done" when the preparer says so, not when it agrees and has been reviewed.

Personal checklists are a symptom of these causes. Replacing them with a better template without fixing ownership and sequencing tends to produce a shared list that falls out of use within a few months.

## The practical intervention

Begin by collecting every personal list and merging them into one inventory of close tasks. For each task record the owner, the backup, the working day on which it should be done, what it depends on, and what evidence shows it is complete, such as a signed reconciliation or a report saved to a folder.

Then put the list where everyone can see and update it. For a small team a shared spreadsheet with clear columns is enough; for larger teams, a task tool or the close management feature of the accounting system is better because it records who completed what and when. The format matters less than the discipline that the shared list is the only list. The wider argument for checklists in routine work is made in [when a checklist is better than an SOP](/insights/when-a-checklist-is-better-than-an-sop-for-routine-business-tasks/).

Next, look for tasks that should not exist. Many close tasks are reconciliations between systems that should agree already. Those are candidates for integration or automation rather than better tracking; see [month-end close depending on manual spreadsheet reconciliations](/discovery/month-end-close-depends-on-manual-spreadsheet-reconciliations/).

Finally, add the control steps that the software leaves to you: setting posting date ranges at the start of the close, and restricting them when the period is final.

## Diagnostic questions

- If your most experienced finance person were away for close week, which tasks would be missed?
- Can the financial manager see the status of every close task without asking anyone?
- Is the order of tasks written down, including which ones depend on others?
- Does each reconciliation have a reviewer and a definition of complete?
- When did you last remove a task from the close because it was no longer needed?

## What good looks like

One shared close plan lists every task with an owner, a backup, a due day and evidence of completion. Status is visible at any time. New staff can follow it. Tasks that only exist to reconcile disagreeing systems are being removed one by one. Posting periods are opened and closed deliberately. The close finishes on the same working day each month regardless of who is on leave. A broader view of why month-end becomes a crisis is in [why month-end feels like an emergency every month](/patterns/why-month-end-feels-like-an-emergency-every-month/).

## Where Mellorca fits

Mellorca helps finance teams consolidate close tasks into one plan, set ownership and sequencing, configure close and posting controls in the accounting system, and remove reconciliation work through integration. During an ERP change, we use the consolidated close plan as a requirement for the new system so nothing is lost in the move.

## Practical next actions

1. Ask everyone involved in month-end to hand in their personal list, in whatever form it exists.
2. Merge the lists into one inventory with owner, backup, due working day, dependency and evidence of completion for each task.
3. Put the inventory in one shared place and agree that it is the only close list from next month.
4. Add explicit tasks for opening and restricting posting dates at the start and end of the close.
5. Mark tasks that exist only to reconcile two systems, and rank them as candidates for integration.
6. Review the list after each close, removing obsolete tasks and recording where the timetable slipped.

*Method note: period-end tasks are described from Microsoft Business Central documentation as an example of how one system structures the close; other accounting systems differ in detail. No benchmark close durations are claimed.*
