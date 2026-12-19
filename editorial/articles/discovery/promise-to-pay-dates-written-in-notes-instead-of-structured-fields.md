---
hub: discovery
record_id: DISC-162
slug: promise-to-pay-dates-written-in-notes-instead-of-structured-fields
title: Promise-to-pay dates written in notes instead of structured fields
description: When a customer says they will pay on Friday and that date lives in a free-text note, nobody is alerted when Friday passes. How to record promises so broken ones are caught the next morning.
lead: When a customer says they will pay on Friday and that date lives in a free-text note, nobody is alerted when Friday passes. How to record promises so broken ones are caught the next morning.
category: Accounts Receivable & Collections
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Accounts Receivable & Collections
problem_domain: Accounts Receivable & Collections
problem_owner: Credit control or finance operations manager
budget_owner: Financial director
sources:
  - Collections process automation FAQ - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/coll-process-auto-faq
  - Collections coordinator workspace - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/collectionsworkspace
  - Collect outstanding balances - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances
related:
  - Sales promises payment extensions that finance cannot see | /discovery/how-informal-payment-extensions-from-sales-undermine-collections/
  - Why credit notes take too long to reach the people chasing payment | /discovery/why-credit-notes-take-too-long-to-reach-the-people-chasing-payment/
  - Customer payment plans kept in a spreadsheet beside the ledger | /discovery/customer-payment-plans-kept-in-a-spreadsheet-beside-the-ledger/
summary: When a customer says they will pay on Friday and that date lives in a free-text note, nobody is alerted when Friday passes. How to record promises so broken ones are caught the next morning.
layout: plain
---
On Tuesday a customer's bookkeeper tells the credit controller that the R86,000 outstanding will be paid on Friday after the director signs off the payment run. The controller types a line into the notes field on the customer account: "Spoke to Thandi, will pay Fri." Friday comes and goes. On the following Wednesday, during the weekly debtors review, someone scrolls through the notes and notices that nothing arrived. Five working days have been lost, and the customer's next payment run is two weeks away.

This is one of the most common gaps in small business collections. The conversation happened, the commitment was real, and it was even written down. It was written down in a place that cannot remind anyone of anything.

## Why notes feel good enough

Free-text notes are quick, they keep the context of the call, and every accounting and CRM system has them. When one person handles all collections and has a small debtors book, that person's memory fills the gap between the note and the follow-up. The note is a record of what was said, and the controller remembers to check.

The approach breaks down in predictable ways. The controller is on leave. The debtors book grows from 80 accounts to 300. Two people share the work. A customer makes three promises over two months, each on a different invoice. At that point the notes field holds a history but not a schedule, and nobody can answer basic questions such as how much cash has been promised for this week, or which promises were broken yesterday.

## What a structured promise looks like

Collections systems treat a promise to pay as a status attached to specific transactions, not as a comment on the customer. Microsoft's [Collections coordinator workspace](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/collectionsworkspace) for Dynamics 365 Finance, for example, has a separate tab that lists open transactions whose collections status has been set to promised to pay, alongside a tab for disputed invoices. A promise is therefore visible as a list of invoices, each with its own status, rather than as a sentence somewhere in a customer history.

The same vendor's [collections process automation FAQ](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/coll-process-auto-faq) shows why this matters. It explains that automated collections steps skip an invoice whose status is promised to pay or disputed. When the status changes to resolved or promise to pay broken, and the invoice is still overdue, the automation picks the invoice up again. The promise pauses the chasing; the broken promise restarts it. A note cannot do either.

Smaller systems are moving the same way. Business Central's documentation on [collecting outstanding balances](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances) describes a preview feature that lets users view and update a dispute status and a promise-to-pay date on invoices from their email client. The common thread is that the promise becomes a field with a date, attached to an invoice.

You do not need either product to apply the principle. A shared spreadsheet or a simple form can hold the same four facts if it is the single place promises go: the invoice or invoices covered, the amount, the promised date and the person who made the promise.

## Why cash-flow pressure makes it urgent

When cash is comfortable, a promise that slips by a week is an irritation. When the business is managing a tight month, it changes decisions. Finance needs to know how much has been promised for the next ten days in order to decide whether to delay a supplier payment or draw on an overdraft. A total of promised cash is impossible to produce from free text, and a forecast built on guesswork about which promises are still good will be wrong. The wider effect on forecasting is covered in [why cash forecasts need to know which invoices are promised or disputed](/discovery/why-cash-forecasts-need-to-know-which-overdue-invoices-are-disputed-promised-or-on-hold/).

There is also a behavioural cost. Customers learn quickly whether a promise is followed up. If a broken promise produces a call the next morning, the next promise tends to be more realistic. If nothing happens for a week, promises become a polite way of ending the call.

## Root cause

The underlying cause is rarely a missing feature. More often the business has never defined a promise as a thing with its own record and its own follow-up rule. Collections is treated as a series of conversations rather than a queue of commitments. That is why the fix starts with a small agreement about what must be captured, before any change to the system.

## Diagnostic questions

- Can you produce, in under five minutes, the total amount customers have promised to pay this week?
- How many promises were broken last month, and how many days passed on average before someone followed up?
- Does a promise stop automatic reminders on the invoices it covers, and does a broken promise restart them?
- If your credit controller were away tomorrow, could a colleague see every open promise without reading notes?

## What good looks like

Every promise is captured at the end of the call as a structured record: invoices covered, amount, date and the customer contact who committed. Reminders on those invoices pause until the date. On the morning after the promised date, any promise without a matching payment appears on a short list for the credit controller, and the account moves back into the normal sequence. Finance can total promised cash by week, and the proportion of promises kept is reviewed monthly. Collections work becomes something that can be shared and prioritised, as discussed in [collections teams chasing customers without a priority queue](/discovery/collections-teams-chase-customers-without-a-priority-queue/), and account managers can see where a customer stands, as covered in [why account managers cannot see what collections has said](/discovery/why-account-managers-cannot-see-what-collections-has-already-said-to-the-customer/).

## Where Mellorca fits

Mellorca helps finance teams define the promise-to-pay record, configure it in the accounting or collections tool they already use, and set up the daily broken-promise list and the reporting that goes with it. Where the current tools cannot hold the data, we design a lightweight form and workflow that feeds the same list, with a clear path to bring it into the main system later. The labour and cash cost of inconsistent follow-up is set out in [late payments nobody follows up](/impact/inconsistent-payment-follow-up-cash-flow-cost/).

## Practical next actions

1. Agree the four facts every promise must record: invoices covered, amount, promised date and the customer contact who made the commitment.
2. Choose one place where promises are recorded, either a status and date field in your accounting or collections system or a single shared register, and stop recording them in notes.
3. Pause automated reminders on promised invoices until the promised date, and make sure they restart if the promise is marked broken.
4. Produce a broken-promise list every morning showing promises whose date has passed without a matching payment, and assign each to a named person.
5. Report the total promised cash for the next two weeks to whoever manages the cash position.
6. Track the percentage of promises kept each month, by customer, and use repeat breakers as an input to credit limits and terms.
