---
hub: discovery
record_id: DISC-174
slug: receivables-reporting-assembled-from-multiple-exports
title: Why your debtors report is still stitched together from several exports
description: When the monthly debtors pack needs an ageing download, a bank file and a dispute workbook merged by hand, it arrives late and nobody trusts it. How to report from one source.
lead: When the monthly debtors pack needs an ageing download, a bank file and a dispute workbook merged by hand, it arrives late and nobody trusts it. How to report from one source.
category: Accounts Receivable & Collections
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Accounts Receivable & Collections
problem_domain: Accounts Receivable & Collections
problem_owner: Credit controller or finance operations lead
budget_owner: Financial director or CFO
sources:
  - Overview of tasks to manage receivables - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-manage-receivables
  - Collect outstanding balances - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances
related:
  - Why customer statements still take days to compile by hand | /discovery/why-customer-statements-still-take-days-to-compile-by-hand/
  - Payment reminders are still sent by hand from individual inboxes | /discovery/payment-reminders-sent-manually-from-individual-inboxes/
  - Large invoices are chased the same way as routine ones, and arrive late | /discovery/large-invoices-chased-the-same-way-as-routine-ones/
summary: When the monthly debtors pack needs an ageing download, a bank file and a dispute workbook merged by hand, it arrives late and nobody trusts it. How to report from one source.
layout: plain
---
It is the second working day of the month and the financial manager of a Johannesburg distribution business has asked for the debtors pack by Thursday. The credit controller starts the same way she always does. She runs the aged balances from the accounting system and saves it as a spreadsheet. She downloads the bank statement for the last week of the month, because some customers paid on the thirty-first and the payments have not been allocated yet. She opens the dispute list she keeps in a separate workbook, and the notes column where she records who promised to pay and when. Then she spends most of a day joining them together with lookups, fixing customer names that are spelled differently in each file, and pasting the result into last month's template.

The report is accurate enough to be useful, but it arrives late, it describes a moment that has already passed, and nobody but the person who built it can explain how the figures were derived.

## What the problem looks like from the inside

Receivables reporting assembled from multiple exports has a recognisable shape. The core ageing comes from the ledger. Everything that gives it meaning comes from somewhere else: unallocated receipts from the bank, disputes from email, promises from a notebook or the CRM, credit limits from a customer master that was last tidied two years ago, and sometimes branch or salesperson splits from a sales system that uses its own customer codes.

Each source is reasonable on its own. The cost sits in the joins. Every month someone repeats the same matching work, makes the same judgement calls about which customer record is the right one, and corrects the same exceptions. Small differences in timing mean the files never quite agree, so the pack carries notes such as "excludes receipts after the 28th" or "dispute list as at Tuesday".

When directors ask a follow-up question, such as how much of the over-90-day balance is genuinely at risk, the answer requires another round of exports. The question gets answered next week, or not at all.

## What the finance team is really trying to solve

People rarely search for "receivables reporting architecture". They search for faster ways to build an aged debtors report, how to show disputed invoices separately, or how to stop the debtors pack depending on one person. Underneath those searches is a simpler need: one view of what each customer owes, what state each overdue item is in, and what is being done about it, available on any day of the month without a rebuild.

That need overlaps with the cash forecast. A forecast that cannot tell a disputed invoice from one with a firm payment date will overstate or understate collections. The point is made in more detail in [why cash forecasts need to know which overdue invoices are disputed, promised or on hold](/discovery/why-cash-forecasts-need-to-know-which-overdue-invoices-are-disputed-promised-or-on-hold/).

## How the accounting system is meant to carry this

Most mid-market accounting and ERP systems are designed to hold far more of this information than many businesses use. Microsoft's overview of [managing receivables in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-manage-receivables) describes applying incoming payments to open customer entries through a payment reconciliation journal that imports a bank statement file or feed and matches payments to entries using configurable rules. It also points to payment tolerances, customer blocking, and an extension that predicts late payment. If payments are applied daily in the ledger, the separate bank download that the credit controller merges at month-end stops being necessary.

The same vendor's page on [collecting outstanding balances](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances) describes customer statements, reminder terms with levels and grace periods, and finance charge memos. It notes that a customer ledger entry marked as on hold will not by itself prompt a reminder, and it describes a preview feature that lets staff update a dispute status and a promise-to-pay date on invoices from Outlook. Whatever system you use, the lesson carries over: dispute and promise information can live on the invoice record, not in a side workbook.

Other platforms use different names for these features. The principle is the same. If a status matters for reporting, it should be a field on the transaction, maintained where the work is done, so that the report can read it rather than reconstruct it.

## Why it becomes urgent

The trigger for most South African businesses is a change in how they bill. A move from once-off invoices to monthly subscriptions, a new branch on its own billing run, or a large customer that pays through a portal all multiply the number of open items and the number of places their status is recorded. The monthly rebuild that took half a day at 200 open invoices takes three days at 1,500. At the same time, lenders and boards ask for receivables information more often, particularly when cash is tight.

## The economic consequence

The direct cost is credit control time spent assembling rather than collecting. A credit controller who spends four or five days a month on the pack is not on the phone to customers during the period when calls matter most. The indirect costs are larger. Decisions about credit holds, provisions and supplier payment timing are made on information that is a week old. Disagreements about whose number is right consume meeting time. And the business carries key-person risk: when the person who knows the joins is on leave, the pack is late or wrong. The broader pattern is described in [how spreadsheet extracts quietly become the reporting system](/discovery/how-spreadsheet-extracts-quietly-become-the-reporting-system/).

## Root causes, not symptoms

The visible symptom is the number of exports. The causes are usually these:

- **Receipts are not applied promptly**, so the ledger understates what has been paid and the bank file has to be merged by hand.
- **Collection states live outside the ledger**: disputes in email, promises in notes, payment arrangements in a workbook. The issue is covered in [why invoice disputes live in email while the ledger says overdue](/discovery/why-invoice-disputes-live-in-email-while-the-ledger-says-overdue/).
- **Customer identity differs between systems**, so every join needs manual matching.
- **The report definition was never written down**, so each month's pack is rebuilt by memory rather than by rule.

## The practical intervention

Start by writing down what the pack must answer. Typically that is total overdue by age band, overdue split by state (disputed, promised, on arrangement, unworked), the largest exposures, and the movement since last month. Then trace each figure back to where its source data lives today.

Next, move each piece of information to the transaction where possible. Apply receipts daily or at least weekly using the bank feed and matching rules. Add dispute, promise date and payment arrangement as fields or statuses on the invoice in your accounting system or collections tool. Clean the customer master so one customer has one code across sales and finance.

Only then automate the report. With the inputs in one place, an aged balance report filtered by state, or a simple query over the ledger, replaces most of the joining work. Some businesses still export to a spreadsheet for formatting, which is fine as long as the spreadsheet only presents data and does not create it. Bank matching itself is a separate improvement worth doing well; the labour involved is described in [manual payment matching turning cash visibility into reconciliation work](/impact/manual-payment-matching-reconciliation-cost/).

## Diagnostic questions

- How many separate files are opened to produce the monthly debtors pack, and who could build it if the usual person was away?
- On any given day, how many receipts are sitting in the bank but not yet applied to invoices?
- Where is a dispute recorded, and can the ledger show which overdue invoices are disputed?
- Does the same customer carry the same code in the sales system and the accounting system?
- Could you answer a director's follow-up question about overdue balances the same day?

## What good looks like

Receipts are applied within a day or two. Every overdue invoice carries a state that the credit controller updates while working the account. The debtors pack is a saved report that anyone in finance can run on any date and get the same result. Month-end effort goes into reviewing the figures and deciding what to do, not into producing them.

## Where Mellorca fits

Mellorca helps finance teams map where receivables information lives today, decide which states belong on the transaction, configure the accounting or collections system to hold them, and connect bank feeds and customer data so the report reads from one source. Where repetitive matching remains, we automate it and leave the judgement calls with the credit controller.

## Practical next actions

1. List every file and system used to build last month's debtors pack and note what each one contributes.
2. Write a one-page definition of the pack: the questions it answers, the age bands, and the collection states it reports.
3. Measure the backlog of unapplied receipts on a normal day and set a target for applying them.
4. Choose where dispute, promise-to-pay and arrangement states will be recorded on the invoice, and stop recording them in side workbooks.
5. Reconcile customer codes between sales and finance for your largest fifty debtors.
6. Rebuild the pack as a saved report from the ledger and compare it with the manual version for two months before retiring the spreadsheet.

*Method note: this article draws on vendor documentation for one widely used mid-market accounting system to illustrate how receivables data can be held on the transaction. Equivalent features exist in other systems under different names. Time estimates are illustrative, not measured benchmarks.*
