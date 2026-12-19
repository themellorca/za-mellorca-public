---
hub: discovery
record_id: DISC-164
slug: why-customer-statements-still-take-days-to-compile-by-hand
title: Why customer statements still take days to compile by hand
description: Month-end statements built from exports, pasted into templates and emailed one by one. Why statement runs stay manual, what errors they introduce, and how to make the statement a report rather than a project.
lead: Month-end statements built from exports, pasted into templates and emailed one by one. Why statement runs stay manual, what errors they introduce, and how to make the statement a report rather than a project.
category: Accounts Receivable & Collections
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Accounts Receivable & Collections
problem_domain: Accounts Receivable & Collections
problem_owner: Debtors or credit control manager
budget_owner: Financial director
sources:
  - Collect outstanding balances - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances
  - Include only open entries on customer statements | https://learn.microsoft.com/en-us/previous-versions/dynamics365/release-plan/2023wave2/smb/dynamics365-business-central/include-only-open-entries-customer-statements
related:
  - Collections handoffs change when staff are absent | /discovery/why-collections-follow-up-changes-whenever-the-credit-controller-is-away/
  - Disputes are tracked separately from invoice status | /discovery/why-invoice-disputes-live-in-email-while-the-ledger-says-overdue/
  - Payment reminders are still sent by hand from individual inboxes | /discovery/payment-reminders-sent-manually-from-individual-inboxes/
summary: Month-end statements built from exports, pasted into templates and emailed one by one. Why statement runs stay manual, what errors they introduce, and how to make the statement a report rather than a project.
layout: plain
---
On the first working day of the month, the debtors clerk at a distribution business starts the statement run. She exports the aged debtors list, exports the transaction listing, pastes both into a workbook, filters customer by customer, copies each customer's lines into a Word template, saves it as a PDF and attaches it to an email. Credit notes posted late on the last day need to be checked by hand. A few customers want statements sent to a procurement portal rather than by email. By the fourth day about 70 of the 140 statements have gone out, and the first customers have already replied that the balance shown does not match their records.

Customer statements are one of the oldest documents in receivables, and in many small and mid-sized businesses they are still assembled rather than generated. That is usually a sign of a gap between what the accounting system can produce and what the business has configured it to produce.

## Why statements end up being built by hand

There are a handful of recurring reasons, and they tend to stack:

- **The standard layout was never set up.** The statement report that came with the system shows the wrong columns or lacks the company letterhead, so someone built a template in a word processor years ago and it became the process.
- **The ledger is not trusted at month end.** Unallocated receipts, unposted credit notes and journal corrections mean the raw ledger balance is wrong for some customers, so the clerk fixes each statement on the way out.
- **Customer contact details are incomplete.** Without a statement email address on every account, the run cannot be sent in bulk, so it is sent one by one.
- **Different customers want different formats.** Some want every transaction for the month, some only what is still open, some want a statement per branch.

Each reason is solvable. Taken together they make the manual route feel safer than the automated one, because the person building statements can catch problems that the system would send straight to the customer.

## What the systems already do

Mainstream accounting systems treat statements as a report, run for many customers at once. Microsoft's documentation on [collecting outstanding balances in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances) describes creating a statement from the customer card as a PDF, or running the Customer Statement report to send customers an overview of their business with you, choosing how it is delivered under output options. It also notes that with multiple currencies the statement is printed in the customer's currency, and that the last date of the statement period is used as the statement date and aging date.

The choice of statement style matters as much as delivery. Microsoft's release note on [including only open entries on customer statements](https://learn.microsoft.com/en-us/previous-versions/dynamics365/release-plan/2023wave2/smb/dynamics365-business-central/include-only-open-entries-customer-statements) describes two styles. A balance style gives the customer an overview of outstanding amounts and a reminder of what is overdue. An open items style shows only entries still open in the date range, plus a balance for open entries before the start date. Many disputes about statements come from customers trying to reconcile a full transaction listing against their own creditors ledger. An open-item statement, showing exactly which invoices make up the balance, is often easier for the customer's accounts payable team to act on.

Other accounting packages popular with South African small businesses have similar statement runs. The point is not the product; it is that the statement should be a configured output of the ledger, not a document assembled after the ledger has been exported.

## Why a billing model change exposes the problem

A manual statement process can cope with a few dozen customers who each receive one or two invoices a month. When the business moves to monthly recurring billing, adds usage charges, or starts invoicing per delivery instead of per order, each statement carries far more lines, and the number of customers on account usually grows at the same time. The time needed to build statements rises in proportion, but the month-end deadline does not move. Statements go out later, and a late statement is less useful: by the time it arrives the customer's payment run has closed.

## The real cost

The labour is visible: several days of a skilled clerk's month. The less visible costs are larger. Statements that arrive late are paid late. Statements with manual corrections occasionally contain errors, which create queries, which delay payment further. When a customer receives a statement showing an invoice they have already paid, the collections team loses credibility, a pattern described in [why paying customers still get overdue reminders](/discovery/why-paying-customers-still-get-overdue-invoice-reminders/). Late credit notes have the same effect, as covered in [why credit notes take too long to reach collections](/discovery/why-credit-notes-take-too-long-to-reach-the-people-chasing-payment/).

## Root cause

Manual statements are usually a symptom of two upstream problems: the ledger is not clean enough on the first day of the month, and the statement report and customer communication settings were never configured. Automating the statement run without fixing the first problem simply sends the errors faster. That is why the intervention starts with receipts allocation and credit note timing, and only then moves to the statement run itself. The matching side of this is covered in [manual payment matching](/impact/manual-payment-matching-reconciliation-cost/).

## Diagnostic questions

- How many working days after month end does the last customer statement go out?
- What proportion of customer accounts have a dedicated statement email address recorded?
- How many unallocated receipts are on the ledger on the first working day of the month?
- Do you know which customers would prefer an open-item statement rather than a full transaction listing?
- How many customer queries each month start with "your statement does not match"?

## What good looks like

On the first working day, receipts are allocated and late credit notes are posted. The statement report, with the company layout and the agreed style for each customer group, runs for all customers on account and is emailed to a recorded statement address. Exceptions, such as customers with no email address or customers who require a portal upload, are a short list handled by hand. The clerk's time moves from building statements to resolving the few queries they generate.

## Where Mellorca fits

Mellorca helps finance teams set up the statement run in the accounting system they already have: configuring the layout and style, cleaning up customer communication details, and tightening the month-end steps that keep the ledger statement-ready. Where statements currently depend on exports and spreadsheets, we replace that chain with a direct report, a pattern discussed in [the hidden cost of spreadsheets connecting core systems](/impact/spreadsheet-exports-imports-connecting-core-systems-manual-integration-cost/).

## Practical next actions

1. Time the last statement run from the first export to the last email, and count the statements that needed manual correction.
2. Record a statement email address on every customer account that is on credit terms, and list the customers who need a portal upload or another channel.
3. Agree a cut-off routine so that receipts are allocated and credit notes posted before the statement run starts.
4. Configure the statement report in your accounting system with your layout, and choose a balance or open-item style for each customer group.
5. Run the statements from the system for one customer group in parallel with the manual process, compare the results, and fix any differences at their source.
6. Switch to the system run for all customers and track statement-related queries each month to confirm they are falling.
