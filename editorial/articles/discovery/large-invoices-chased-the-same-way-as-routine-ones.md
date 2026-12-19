---
hub: discovery
record_id: DISC-169
slug: large-invoices-chased-the-same-way-as-routine-ones
title: Large invoices are chased the same way as routine ones, and arrive late
description: A R1.2 million milestone invoice gets the same reminder sequence as a R3,000 monthly fee. Why one collections process for every invoice size is a cash risk, and how to give large invoices their own watch list.
lead: A R1.2 million milestone invoice gets the same reminder sequence as a R3,000 monthly fee. Why one collections process for every invoice size is a cash risk, and how to give large invoices their own watch list.
category: Accounts Receivable & Collections
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Accounts Receivable & Collections
problem_domain: Accounts Receivable & Collections
problem_owner: Credit manager or finance operations manager
budget_owner: Financial director or managing director
sources:
  - Collections coordinator workspace - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/collectionsworkspace
  - Collections management key concepts - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-collections-concepts
  - Set Up Reminder Terms and Levels - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/finance-setup-reminders
related:
  - Recurring invoice failures are handled as isolated exceptions | /discovery/why-recurring-invoice-failures-need-a-reason-code-and-an-owner/
  - Customers receive reminders for invoices they already paid | /discovery/why-paying-customers-still-get-overdue-invoice-reminders/
  - Customer payments arrive without the references needed to match them | /discovery/customer-payments-arrive-without-the-references-needed-to-match-them/
summary: A R1.2 million milestone invoice gets the same reminder sequence as a R3,000 monthly fee. Why one collections process for every invoice size is a cash risk, and how to give large invoices their own watch list.
layout: plain
---
An engineering services firm bills most customers a few thousand rand a month for maintenance. Twice a year it completes an installation project and issues a single invoice for well over a million rand. That invoice goes into the same accounting system, with the same 30-day terms and the same reminder sequence as everything else. The first reminder goes out seven days after the due date. The customer's reply arrives a week later: the invoice was never loaded because it did not quote the order number, and the project sign-off was sitting with someone who has since gone on leave. By the time the payment lands, the business has spent two months carrying its own payroll on an overdraft.

Treating every invoice the same is fair and simple. It also means the invoices that matter most to cash flow get the least attention, because the routine process was designed around the many small ones.

## Why one process for every invoice is the default

Collections processes in small and mid-sized businesses grow out of the billing that dominates the ledger. If most invoices are small and recurring, the process is built for volume: a standard reminder after the due date, a second one a week later, a phone call after that. It works well for small balances. Nobody stops to ask whether a single invoice worth more than the whole monthly run should follow the same path.

The question becomes urgent when billing changes. A move to annual upfront billing, milestone invoicing on projects, or a new large contract customer puts a few very large invoices into a ledger designed for many small ones. Those invoices dominate the cash position, and they carry risks that small invoices rarely do: approval chains at the customer, contract milestones that must be signed off, purchase order matching, and sometimes retention or penalty clauses.

## What collections tools assume

Collections software generally assumes that work should be segmented by value and risk rather than handled as one list. Microsoft's [Collections coordinator workspace](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/collectionsworkspace) for Dynamics 365 Finance includes a landing page with a highest balances grid, showing the top customers by outstanding balance alongside credit limit, credit available and a risk score, next to a separate grid of the most aged balances. The design choice is telling: the collector is shown the largest exposures and the oldest ones as two different views.

The same product's description of [collections management concepts](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-collections-concepts) explains customer pools as queries that define a group of customers, used to filter collections work and assign it to collections agents. A pool can be as simple as "customers with an open invoice above a set amount", giving one person ownership of the large exposures.

Smaller systems offer a lighter version. Business Central's guide to [setting up reminder terms and levels](https://learn.microsoft.com/en-us/dynamics365/business-central/finance-setup-reminders) notes that you can set up any number of reminder terms, each with its own levels, grace periods and texts, and assign them to customers on the customer card. A business can therefore give its large-contract customers a different sequence, for example a courtesy confirmation before the due date and a call rather than a letter as the first step.

## The economic consequence

The arithmetic is straightforward. A one-month delay on a R3,000 invoice barely shows in the bank balance. A one-month delay on a R1.2 million invoice can decide whether the business draws on its overdraft, delays a supplier or postpones a hire. Large invoices also tend to fail for administrative reasons that a routine reminder cannot fix: a missing order number, a wrong legal entity, an unsigned completion certificate. By the time the standard reminder discovers the problem, the customer's payment run has passed. The broader cost of learning about cash trouble late is covered in [cash trouble you see too late](/impact/not-seeing-cash-flow-problems-until-urgent-cost-of-delayed-financial-warning/).

## Root cause

The root cause is a collections design that has no concept of materiality. There is no threshold, no owner for large exposures and no pre-due-date step. Collectors work the list in due-date order or alphabetically, so a large invoice gets attention only when it becomes overdue, which is too late for the problems most likely to delay it. This is closely related to the lack of a ranked queue described in [collections teams chasing customers without a priority queue](/discovery/collections-teams-chase-customers-without-a-priority-queue/).

## A practical intervention

The fix does not need new software. It needs a threshold and a short routine for invoices above it:

- **Before issue:** confirm the order number, the billing entity, the approver at the customer and any sign-off document the invoice depends on.
- **At issue:** send the invoice to a named person as well as the accounts mailbox, and ask for confirmation that it has been loaded.
- **Before due date:** check which payment run the invoice is scheduled for. If it is not scheduled, find out why while there is still time to fix it.
- **After due date:** escalate on day one with a call, not a letter, and involve the account manager or project lead who holds the relationship.

Where queries arise, record them as disputes against the invoice rather than in email, as discussed in [why invoice disputes live in email](/discovery/why-invoice-disputes-live-in-email-while-the-ledger-says-overdue/).

## Diagnostic questions

- What share of your receivables value sits in your ten largest open invoices today?
- Is there a value above which an invoice is handled differently, and is it written down?
- For large invoices issued last year, how many were paid late because of an administrative issue that could have been found before the due date?
- Who owns each large open invoice by name, and do they check its payment-run status before it falls due?

## What good looks like

Every invoice above the threshold appears on a short watch list from the day it is issued. Each one has an owner, a confirmed customer approver and a known payment run. Collectors look at that list first each week, and finance reports it separately in the cash forecast. Routine invoices continue through the automated sequence. Customers that become a risk are spotted earlier, as discussed in [the cost of acting late on overdue accounts](/impact/customers-becoming-payment-risks-late-action-overdue-accounts-cost/).

## Where Mellorca fits

Mellorca helps finance teams set the threshold, define the pre-due-date routine and configure the watch list, reminder terms and reporting in the accounting or collections tool already in use. Where large invoices depend on project sign-off, we connect the billing step to the project or contract record so the evidence is ready when the invoice goes out.

## Practical next actions

1. List all open invoices by value and work out what share of the total the largest ten represent.
2. Set a written value threshold above which invoices go on a watch list and receive individual handling.
3. Assign a named owner to every invoice above the threshold, and include the account manager or project lead as a second contact.
4. Before issuing a large invoice, confirm the order number, billing entity, customer approver and any required sign-off document.
5. Seven to ten days before the due date, confirm with the customer which payment run the invoice is scheduled for.
6. Set up a separate reminder sequence for large-invoice customers in your accounting system, starting with a call on the first day after the due date.
