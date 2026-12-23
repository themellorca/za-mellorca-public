---
hub: discovery
record_id: DISC-170
slug: customers-cannot-see-a-clear-self-service-account-statement
title: When customers cannot see a clear account statement for themselves
description: Customers who must email for a statement leave your invoices out of their payment run. How an open items view they can open themselves speeds up payment.
lead: Customers who must email for a statement leave your invoices out of their payment run. How an open items view they can open themselves speeds up payment.
category: Accounts Receivable & Collections
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Accounts Receivable & Collections
problem_domain: Accounts Receivable & Collections
problem_owner: Debtors or credit control manager
budget_owner: Financial director or CFO
sources:
  - Collect outstanding balances - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances
  - Include only open entries on customer statements | https://learn.microsoft.com/en-ca/dynamics365/release-plan/2023wave2/smb/dynamics365-business-central/include-only-open-entries-customer-statements
  - Provide a customer portal to your customers | https://docs.stripe.com/customer-management
related:
  - Sales promises payment extensions that finance cannot see | /discovery/how-informal-payment-extensions-from-sales-undermine-collections/
  - Customer payment plans kept in a spreadsheet beside the ledger | /discovery/customer-payment-plans-kept-in-a-spreadsheet-beside-the-ledger/
  - Collections activity is not visible to account managers | /discovery/why-account-managers-cannot-see-what-collections-has-already-said-to-the-customer/
summary: Customers who must email for a statement leave your invoices out of their payment run. How an open items view they can open themselves speeds up payment.
layout: plain
---
The accounts payable clerk at a mid-sized engineering firm in Gqeberha is preparing a payment run. One of her suppliers, an industrial consumables distributor, shows a balance of R184,000 in her system. She wants to know which invoices the distributor still considers open, whether last month's payment was allocated, and whether a credit for returned goods has been processed. There is nowhere to look. She emails the distributor's debtors department and waits two days for a PDF statement. By then the payment run has gone, without that supplier in it.

The distributor's finance system holds every answer she needed. None of it was available to her without asking a person.

## The problem in plain language

Customers on account need to see their position with you: what is open, what has been paid, what credits have been applied and what is overdue. In many businesses that view exists only as a monthly statement compiled by the debtors team, or as a one-off PDF sent on request. Between statements, customers cannot check anything for themselves. They phone or email, the debtors team stops to answer, and payment waits for the reply.

Even when statements arrive, they are not always clear. A balance-forward layout can hide which invoices make up the amount, unallocated payments may appear as separate lines that look like errors, and credits that are agreed but not yet processed are invisible. The customer's accounts team then has to reconcile your statement against their records before they will pay.

## What finance teams are actually trying to solve

Finance managers describe this as "customers keep asking for statements" or "customers say they cannot see what is owed". What they want is a current, readable account view that authorised customer contacts can open at any time, showing open items rather than just a balance, so that the customer's own payment run can include the right invoices without a phone call. The effort of producing month-end statements is a separate issue, covered in [why customer statements still take days to compile by hand](/discovery/why-customer-statements-still-take-days-to-compile-by-hand/). This article is about what the customer can see, and when.

## What systems already offer

The statement itself is usually a standard report. Microsoft's overview of [collecting outstanding balances](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances) in Business Central describes sending statements that show balances, overdue balances and the relevant transactions, either open entries or all entries posted in a chosen period. Its release note on [including only open entries on customer statements](https://learn.microsoft.com/en-ca/dynamics365/release-plan/2023wave2/smb/dynamics365-business-central/include-only-open-entries-customer-statements) explains the difference between a balance style, which gives an overview of outstanding amounts, and an open items style, which shows only entries still open within the date range plus a balance brought forward. For a customer trying to decide what to pay, the open items view is usually the more useful one.

Self-service is the second step: making that view available without a request. Billing platforms show what this looks like. Stripe's documentation on [providing a customer portal](https://docs.stripe.com/customer-management) describes a portal where customers manage their account details and can pay, download and view current and past invoices. Businesses on ERP or accounting systems without a built-in portal can achieve a similar result through a portal product connected to the ledger, or through a secure link to an up-to-date statement.

## Why this becomes urgent

A collections backlog makes it visible. When collectors chase overdue balances, many customers respond with a request for a statement or a list of open invoices, and each request adds a delay before payment. Other triggers include customers' own move to automated payables that expects supplier data on demand, growth in the number of accounts without growth in the debtors team, and complaints from key customers about chasing for information.

## The economic consequence

The cost is slower cash. Customers whose payables teams cannot confirm open invoices often leave those invoices out of the current payment run, and the next run may be a week or a month later. Debtors staff spend time answering balance queries instead of working overdue accounts. Unclear statements also generate disputes that are really reconciliation questions: an unallocated payment or an unprocessed credit looks like an error until someone explains it. Some of those questions come from payments that arrived but were not yet applied, a problem described in [why paying customers still get overdue invoice reminders](/discovery/why-paying-customers-still-get-overdue-invoice-reminders/).

## The root cause

The root cause is that the statement was designed as an outbound document, sent by finance on finance's schedule, rather than as a view the customer can use when they need it. The ledger has the data; the business never decided to expose it. Where self-service was considered, concerns about showing incorrect data stalled the idea, because cash application and credit processing ran days behind. And nobody owns the customer's experience of the account: sales owns the relationship, finance owns the ledger, and the gap between them is where the statement request sits. General help content cannot fill this gap, as explained in [help articles that cannot fix account problems without live account data](/discovery/help-articles-cannot-fix-account-problems-without-live-account-data/).

## A practical intervention

Choose an open items layout. Show each open invoice, payment and credit with its reference, date, due date and remaining amount, with overdue items clearly marked and unallocated payments labelled as such.

Keep the data current. Self-service is only as good as the ledger behind it, so apply receipts and process agreed credits daily before exposing the view.

Pick a delivery route. Use a built-in portal if your system has one, a connected portal product if it does not, or, as a first step, a scheduled open items statement sent automatically each week to the payables contact.

Control access. Give access only to named, authorised contacts at each customer, remove it when they leave, and show only that customer's data.

Measure the effect. Count statement and balance requests per month before and after, and track how quickly customers pay after the view is available.

## Diagnostic questions

- How many statement or balance requests does your debtors team answer each week?
- Can a customer see their open invoices today without contacting you?
- Does your statement show open items, or only a balance carried forward?
- How long after a payment arrives does it appear correctly on the customer's statement?
- Who decides which customer contacts may see account information, and how is access removed?

## What good looks like

Authorised customer contacts can open a current, open items view of their account at any time. Payments and credits appear within a day. Statement requests fall to a trickle, debtors staff spend their time on genuinely overdue accounts, and customers' payment runs include your invoices because their payables teams can confirm them without asking.

## Where Mellorca fits

Mellorca helps businesses choose a statement layout, connect a portal or automated statement route to their finance system, and set up the access controls behind it, through [systems implementation and integration](/services/systems-implementation-integration/). More on receivables and billing is collected under our [finance and revenue operations](/topics/finance-and-revenue-operations/) topic.

## Practical next actions

1. Count the statement and balance requests your debtors team received last month to set a baseline.
2. Switch your standard customer statement to an open items layout and check it with three regular customers.
3. Confirm that receipts and agreed credits are applied daily before you expose any self-service view.
4. Check whether your finance system has a customer portal, or which portal products connect to it.
5. As an interim step, schedule a weekly open items statement to each customer's payables contact.
6. Agree how customer contacts are authorised and removed, and record who owns that process.

## Common questions

### Should customers see a balance-forward or an open items statement?

For customers deciding what to pay, an open items statement is usually clearer because it lists each invoice still owed. A balance view can still be useful as a summary alongside it.

### Is a customer portal worth it for a small business?

It depends on how many statement requests you handle and how many accounts you run. A scheduled open items statement by email can deliver much of the benefit before you invest in a portal.

### What if the ledger is not up to date?

Fix that first. Showing customers stale data creates more queries, so apply payments and credits daily before offering self-service.

*Method note: this article uses one ERP vendor's documentation to illustrate statement layouts and one billing platform's documentation to illustrate a customer portal. Other systems offer comparable features. The Gqeberha scenario and the amount in it are illustrative, and no payment-speed figures are claimed.*
