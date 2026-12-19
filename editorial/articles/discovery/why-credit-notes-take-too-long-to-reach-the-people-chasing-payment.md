---
hub: discovery
record_id: DISC-157
slug: why-credit-notes-take-too-long-to-reach-the-people-chasing-payment
title: Why credit notes take too long to reach the people chasing payment
description: A customer is promised a credit, but the credit controller only sees the full invoice as overdue. How slow credit note processing distorts collections and cash forecasts, and how to close the gap.
lead: A customer is promised a credit, but the credit controller only sees the full invoice as overdue. How slow credit note processing distorts collections and cash forecasts, and how to close the gap.
category: Accounts Receivable & Collections
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Accounts Receivable & Collections
problem_domain: Accounts Receivable & Collections
problem_owner: Credit controller or finance operations manager
budget_owner: CFO
sources:
  - Correct or cancel a posted sales invoice - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-correct-cancel-sales-invoice
  - Reconcile customer payments with the cash receipt journal or from customer ledger entries - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-how-apply-sales-transactions-manually
related:
  - Customer payment plans kept in a spreadsheet beside the ledger | /discovery/customer-payment-plans-kept-in-a-spreadsheet-beside-the-ledger/
  - Sales promises payment extensions that finance cannot see | /discovery/how-informal-payment-extensions-from-sales-undermine-collections/
  - Failed direct debits do not automatically create follow-up work | /discovery/failed-direct-debits-do-not-automatically-create-follow-up-work/
summary: A customer is promised a credit, but the credit controller only sees the full invoice as overdue. How slow credit note processing distorts collections and cash forecasts, and how to close the gap.
layout: plain
---
A Pretoria office supplies distributor agrees with a school group that eleven boxes of damaged printer cartridges will be credited. The sales representative confirms it by email on the 3rd. The returns are received on the 9th. The credit note request reaches finance on the 17th, waits for the sales manager's approval, and is posted on the 28th. Meanwhile the credit controller, who saw none of this, sends two overdue reminders for the full invoice and places the account on stop. The school's bursar refuses to pay anything until the statement is right.

## The problem in plain language

A credit note is the document that reduces what a customer owes, whether because goods came back, a price was wrong or a service fell short. The decision to give a credit is usually made quickly, by a salesperson, account manager or service lead. Turning that decision into a posted credit note and applying it against the right invoice often takes much longer. During that gap, the ledger still shows the full amount as owed. Collections staff chase a balance the customer does not accept, statements are wrong, and the customer holds back payment on invoices that are not in dispute at all.

## What the buyer is actually trying to solve

The credit controller or finance operations manager wants collections to work from the true collectable balance. In practice that means three things: knowing as soon as a credit has been agreed, getting the credit note approved and posted quickly, and applying it to the correct invoice so the customer's account and statement are right. Searches such as "credit note delays", "credit note approval process" or "collections chasing credited invoices" all point to the same gap between commercial decision and accounting record.

## Evidence and system mechanism

### A credit note is a separate document that must be created and posted

Accounting systems do not change a posted invoice in place. Microsoft's documentation on [correcting or cancelling a posted sales invoice in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-correct-cancel-sales-invoice) explains that an unpaid, not fully shipped invoice can be cancelled or corrected, which creates and posts a corrective credit memo automatically. In other cases, including once an invoice is partly or fully paid, a sales credit memo has to be created, optionally with a sales return order. The credit memo reverses the invoice's entries and stays in the audit trail. Each route requires someone in finance to take an action, and nothing happens in the ledger until they do.

### The credit has to be applied before the balance is right

Posting a credit note is not the end of the process. Business Central's guidance on [applying customer ledger entries](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-how-apply-sales-transactions-manually) shows that a credit memo can be applied to one or several open invoices, either when it is posted or afterwards, and that closing entries keeps customer statistics, statements and finance charges up to date. If the credit is posted without being applied, the customer's account may show both an open invoice and an open credit, and an ageing report may still count the invoice as overdue.

## Why this becomes urgent

Cash-flow pressure exposes the gap. When finance tightens collections, every overdue balance gets chased harder, including those already credited in principle. Customers react by withholding payment on the whole account. Overdue figures look worse than they are, which distorts cash forecasts and board reporting. Other triggers include a spike in returns after a product problem, a pricing error affecting many invoices, and a new credit control team that does not know which customers have open service issues.

## Economic consequence

The direct cost is delayed cash: customers hold back payment on undisputed invoices until their statement is corrected. Collections time is spent on balances that are not collectable, while genuinely overdue accounts wait. Placing a customer on stop because of an unprocessed credit can lose orders and damage the relationship. Forecasts built on ageing reports overstate receivables. At month-end, finance spends time reconciling credits agreed but not posted, and auditors may question credits backdated to an earlier period.

## Root cause

- **Credit decisions made outside finance.** Sales or service agree credits by phone or email, with no structured request into finance.
- **Approval queues without limits or deadlines.** Every credit, however small, waits for the same senior approver.
- **Returns and credits not linked.** Goods come back, but the receipt does not trigger the credit process.
- **Credits posted but not applied.** The credit note sits as an unapplied balance while the invoice still ages.
- **Collections not told.** Credit controllers have no view of credits that are agreed but not yet posted.

## What good looks like

Any agreed credit starts as a request in a shared system, linked to the customer and the original invoice, with a reason code and amount. As soon as the request exists, the invoice is flagged so collections pause chasing that amount. Approval limits mean small credits are approved by a team lead the same day, while larger ones go to a senior approver with a target turnaround. Returns received trigger the credit automatically where the terms are clear. When the credit note is posted, it is applied to the original invoice at the same time. A weekly report shows open credit requests by age and reason, and the most common reasons are fed back to sales, pricing or operations.

The same visibility gap appears in related problems: [disputes held in email while the ledger says overdue](/discovery/why-invoice-disputes-live-in-email-while-the-ledger-says-overdue/), [paying customers receiving reminders](/discovery/why-paying-customers-still-get-overdue-invoice-reminders/) and [cash forecasts that cannot tell disputed from overdue](/discovery/why-cash-forecasts-need-to-know-which-overdue-invoices-are-disputed-promised-or-on-hold/).

## Diagnostic questions

- How many days, on average, pass between a credit being agreed with a customer and the credit note being posted?
- Can a credit controller see credits that have been agreed but not yet posted?
- Are credit notes applied to specific invoices when posted, or left unapplied?
- Do approval limits differ by credit size?
- Which reasons account for most of your credit notes?

## Practical next actions

1. Measure the elapsed time from agreement to posting for the last fifty credit notes, using email dates where nothing else exists.
2. Create a single credit request form or record, linked to the customer and invoice, that sales and service must use.
3. Flag the related invoice when a request is raised so collections reminders pause for the credited amount.
4. Set approval limits by value and a target turnaround for each level.
5. Make application to the original invoice part of the posting step, and review unapplied credits weekly.
6. Report credit reasons monthly and assign the top three to the teams that can prevent them.

## Where Mellorca fits

Mellorca helps finance teams redesign the credit request and approval flow, connect returns and service systems to accounting, and automate notifications to collections. This work sits within [digital operations improvement](/services/digital-operations-improvement/), typically starting with a measurement of current credit note cycle times.

## Method note

This article uses Microsoft Dynamics 365 Business Central documentation to show how credit memos are created, posted and applied. Other accounting systems use different terms, but the separation between agreeing, posting and applying a credit is common. VAT rules for credit notes in South Africa also apply and should be confirmed with a tax adviser. The opening example is illustrative.
