---
hub: discovery
record_id: DISC-172
slug: customer-payment-plans-kept-in-a-spreadsheet-beside-the-ledger
title: Customer payment plans kept in a spreadsheet beside the ledger
description: An arrangement to clear R240,000 in six instalments lives in a workbook only the credit controller opens. Why that leaves reminders, forecasts and missed instalments out of step, and how to record plans where collections can act on them.
lead: An arrangement to clear R240,000 in six instalments lives in a workbook only the credit controller opens. Why that leaves reminders, forecasts and missed instalments out of step, and how to record plans where collections can act on them.
category: Accounts Receivable & Collections
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Accounts Receivable & Collections
problem_domain: Accounts Receivable & Collections
problem_owner: Credit control or finance operations manager
budget_owner: Financial director
sources:
  - Payment Schedule - Training | https://learn.microsoft.com/en-us/training/modules/configure-accounts-receivable-dyn365-finance/2-payment-schedule
  - Collections process automation FAQ - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/coll-process-auto-faq
  - Collect outstanding balances - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances
related:
  - Why credit notes take too long to reach the people chasing payment | /discovery/why-credit-notes-take-too-long-to-reach-the-people-chasing-payment/
  - Payment reminders are still sent by hand from individual inboxes | /discovery/payment-reminders-sent-manually-from-individual-inboxes/
  - Promise-to-pay dates written in notes instead of structured fields | /discovery/promise-to-pay-dates-written-in-notes-instead-of-structured-fields/
summary: An arrangement to clear R240,000 in six instalments lives in a workbook only the credit controller opens. Why that leaves reminders, forecasts and missed instalments out of step, and how to record plans where collections can act on them.
layout: plain
---
A long-standing customer falls behind by R240,000 after losing a contract of its own. The credit controller and the customer's owner agree that the balance will be cleared in six monthly instalments of R40,000, with current invoices paid on normal terms. The controller sets up a tab in her collections workbook with the six dates and amounts. The ledger still shows R240,000 overdue. The next morning the automated reminder run sends the customer a final demand. Two months later, an instalment arrives R15,000 short, and nobody notices until the controller updates the workbook at month end.

Payment plans are a normal part of collections, especially when customers are under pressure. The problem is where they are kept. A plan recorded only in a spreadsheet next to the ledger creates a second version of what the customer owes and when, and every other part of the receivables process keeps working from the first version.

## Why plans end up in spreadsheets

An instalment arrangement is usually agreed on a phone call or in a meeting, often under time pressure, and it rarely matches the structure of the invoices it covers. Six instalments may cover nine invoices of different ages. The accounting system holds invoices with due dates; it does not obviously hold "R40,000 on the 25th of each month until June". The spreadsheet is the fastest way to write the plan down, and in the moment that is what matters.

Over time the workbook becomes the only place the plan exists. The ledger, the reminder run, the aged debtors report and the cash forecast all continue to treat the original invoices as overdue, because nothing in the system says otherwise.

## How receivables systems model instalments

Accounting and ERP systems have long had a way to represent instalments directly. Microsoft's training material on [payment schedules in Dynamics 365 Finance](https://learn.microsoft.com/en-us/training/modules/configure-accounts-receivable-dyn365-finance/2-payment-schedule) describes defining the number of installments, the amount of each and the due date of each. Allocation can be by fixed amount, fixed number of payments, or specified amounts on specified dates, with a minimum installment amount. The training gives the example of an invoice paid in equal monthly amounts and notes that during the plan the invoice is not considered past due as long as the scheduled payments are made on time.

That last point is the heart of the problem. When the schedule lives in the system, the system knows the difference between "overdue" and "on a plan and up to date". When it lives in a spreadsheet, the system cannot tell them apart.

Even without formal payment schedules, collections tools let you mark invoices so they are treated differently. The [collections process automation FAQ](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/coll-process-auto-faq) explains that invoices with a status of promised to pay are skipped by automated collections steps, and picked up again when the status changes to promise to pay broken. Business Central's guide to [collecting outstanding balances](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances) notes that a customer ledger entry marked on hold does not prompt the creation of a reminder by itself. Either mechanism can stop the system from sending a final demand to a customer who is keeping to an agreed plan.

## Why cash-flow pressure makes it urgent

When customers are under strain, more of them ask for time, and the business is more dependent on each instalment arriving. A handful of plans in a workbook may be manageable. Ten or twenty, each with its own dates and amounts, are not. Missed or short instalments go unnoticed for weeks. Customers who are keeping their side of the deal receive automated demands and lose trust in the arrangement. The cash forecast either ignores the plans, overstating how much overdue money will come in at once, or includes them through a manual adjustment that nobody else can check.

Plans also have a habit of being agreed by people outside credit control. When a salesperson or director agrees one informally, the risks multiply, as described in [how informal payment extensions from sales undermine collections](/discovery/how-informal-payment-extensions-from-sales-undermine-collections/).

## Root cause

The cause is not that the credit controller chose a spreadsheet. It is that the business has no defined way of recording an arrangement in the system of record, and no rule for what happens when an instalment is missed. The spreadsheet fills a gap in the process design. The general risks of using a workbook as form, database and workflow at once are set out in [one spreadsheet, three jobs](/impact/spreadsheet-as-form-database-workflow-errors-maintenance-cost/).

## Diagnostic questions

- How many customers are on payment plans today, and could someone other than the credit controller list them with their next instalment date?
- Do customers on a plan still receive automated overdue reminders on the invoices the plan covers?
- How quickly is a missed or short instalment noticed, and by whom?
- Does the cash forecast use the plan dates, or the original invoice due dates?
- Is every plan confirmed to the customer in writing, with what happens if an instalment is missed?

## What good looks like

Each arrangement is approved within a written policy, confirmed to the customer in writing and recorded where collections works: as a payment schedule on the invoices, or as a status and dated instalment list that the system can read. Covered invoices are excluded from the automated reminder run while the plan is current. On the day after each instalment date, any shortfall appears on an exceptions list and the plan's status changes, which restarts normal collections if needed. The forecast uses instalment dates, and anyone covering for the credit controller can see every plan, a point that matters for the reasons discussed in [why collections follow-up changes when the credit controller is away](/discovery/why-collections-follow-up-changes-whenever-the-credit-controller-is-away/).

## Where Mellorca fits

Mellorca helps finance teams write a simple payment arrangement policy, choose how plans are represented in the accounting or collections system already in use, and set up the reminder exclusions, missed-instalment alerts and forecast inputs that go with it. Where the system genuinely cannot hold the schedule, we design a single controlled register that feeds the same alerts, so the workbook stops being the only record. For the related problem of reminders going to customers who have already paid, see [why paying customers still get overdue reminders](/discovery/why-paying-customers-still-get-overdue-invoice-reminders/).

## Practical next actions

1. List every active payment plan with the customer, invoices covered, instalment dates and amounts, and the person who agreed it.
2. Write a short payment arrangement policy setting who may approve a plan, the maximum term and what happens when an instalment is missed.
3. Choose how plans will be recorded in your receivables system, using payment schedules, an on-hold flag or a promised-to-pay status, and stop keeping them only in a workbook.
4. Exclude invoices covered by a current plan from automated reminders, and make sure they return to the normal sequence if the plan is broken.
5. Create a daily or weekly check that compares instalments due with payments received and flags any missed or short payment.
6. Feed instalment dates, rather than original due dates, into the cash forecast for customers on a plan.
