---
hub: discovery
record_id: DISC-090
slug: when-sales-order-problems-are-solved-in-email-chains-instead-of-the-order-system
title: When sales order problems are solved in email chains instead of the order system
description: Orders stuck on missing addresses, credit questions or export paperwork get resolved by long email threads nobody else can see. Why exceptions need a status, a reason and an owner in the order system.
lead: Orders stuck on missing addresses, credit questions or export paperwork get resolved by long email threads nobody else can see. Why exceptions need a status, a reason and an owner in the order system.
category: Quote-to-Cash & Revenue Operations
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Quote-to-Cash & Revenue Operations
problem_domain: Quote-to-Cash & Revenue Operations
problem_owner: Revenue operations or sales operations lead
budget_owner: CRO, CFO or COO
sources:
  - Manage order holds - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/sales-marketing/tasks/manage-order-holds
  - Implementing Order Management | https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/faiom/guidelines-for-setting-up-holds-on-sales-orders.html
related:
  - Quote revisions create duplicate or contradictory order instructions | /discovery/why-revised-quotes-need-numbered-versions-before-they-become-orders/
  - Quoted delivery dates are not checked against capacity | /discovery/quoted-delivery-dates-are-not-checked-against-capacity/
  - Why cancelled and reduced orders take so long to reach the revenue forecast | /discovery/why-order-cancellations-and-reductions-take-weeks-to-change-the-revenue-forecast/
summary: Orders stuck on missing addresses, credit questions or export paperwork get resolved by long email threads nobody else can see. Why exceptions need a status, a reason and an owner in the order system.
layout: plain
---
A Durban manufacturer of irrigation parts wins its first distributors in Botswana and Zambia. Within two months, order administration is running on email. One order waits for a revised pro forma because the customer's import permit names a different entity. Another waits for credit approval on a new account. A third has the wrong delivery terms. Each thread has six people copied, and the subject lines no longer match the content. When the sales director asks how many export orders are stuck and why, the answer takes a day to compile and is out of date by the time it arrives.

## The problem in plain language

Every business has orders that cannot go straight through. The address is incomplete, the customer is over its credit limit, the price on the order does not match the quote, stock is short, or a document is missing. These are exceptions. In many businesses the order system knows only that the order exists and is not yet shipped. The reason it is stuck, who is dealing with it and what decision is needed all sit in an email chain. The order looks the same as any other open order, and the exception is invisible to anyone not on the thread.

## What the buyer is actually trying to solve

The revenue or sales operations lead wants to answer four questions without a manual exercise. Which orders are blocked right now? Why is each one blocked? Who has to act, and by when? And which types of exception keep recurring, so that the cause can be fixed upstream? People search for this as "order exception management", "order hold reasons" or "stop managing orders by email". What they need is for the exception to become part of the order record.

## Evidence and system mechanism

### Order systems already provide holds with reasons and owners

Most order and ERP systems have a hold mechanism. Microsoft's documentation on [managing order holds in Dynamics 365 Supply Chain Management](https://learn.microsoft.com/en-us/dynamics365/supply-chain/sales-marketing/tasks/manage-order-holds) describes hold codes for each type of hold, for example waiting for a customer callback or a credit review. Each code can be restricted so that only users with a given security role can remove it, and an order on hold cannot be picked or packed until the hold is cleared. An order holds workbench shows current and processed holds, and a user can check out a hold so others cannot clear it while they work on it.

### Holds can stop specific steps, and some are applied automatically

Oracle's [guidelines for setting up holds on sales orders](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/faiom/guidelines-for-setting-up-holds-on-sales-orders.html) explain that a hold stops a step in the order process, such as shipping, until it is released. The hold code setup controls which roles can apply and release each hold, and some holds, such as a credit check hold, are applied and released by the system itself. The capability to make exceptions visible, owned and controlled exists in mainstream products. The gap is usually that it has not been configured for the exceptions the business actually has.

## Why this becomes urgent

International expansion multiplies exceptions. Cross-border orders bring new checks: export documentation, customer import requirements, delivery terms, currency and payment security. Each new check is a new reason for an order to stop. If the only way to manage those stops is email, volume rises faster than the team can track. Other triggers include a growing distributor channel, a move to a new ERP, a key order administrator leaving, and a customer complaint about an order nobody knew was stuck.

## Economic consequence

Orders resolved by email take longer to ship, which delays invoicing and cash. Customers chase for updates, and staff spend time searching inboxes to answer them. Because exceptions are not recorded with a reason, the business cannot see which causes are most common or most costly, so the same problems recur. Credit decisions taken in email are hard to evidence later. When the one person who knows the history of a thread is away, the order waits. Sales teams lose confidence in delivery dates and start making promises around the system rather than through it.

## Root cause

- **Hold features unused or generic.** The order system has holds, but only one or two broad codes, or none, so staff fall back on email.
- **Exception reasons not defined.** Nobody has listed the ten or so reasons orders actually stop, so they cannot be coded.
- **Ownership unclear.** Credit, sales, logistics and finance each assume another team is dealing with the order.
- **Information requested outside the record.** Missing documents and approvals are asked for and received by email, and the answer is never attached to the order.
- **No measure of time on hold.** Without a start and end time for each exception, nobody can see delays building up.

## What good looks like

Every stuck order carries a hold with a specific reason code, such as missing export document, credit review, price mismatch or address incomplete. Each code has an owning role, a target resolution time and a rule for who may release it. Requests to customers or colleagues are logged against the order, and replies are attached. A daily view lists open exceptions by reason and age, and a monthly report shows which reasons are most frequent. Recurring causes are fixed upstream, for example by adding export fields to the quote or running credit checks before orders are confirmed.

This links to several neighbouring problems: [orders that do not carry the accepted quote terms](/discovery/why-orders-must-carry-the-price-and-terms-of-the-accepted-quote/), [credit checks that happen after delivery has been promised](/discovery/why-credit-checks-happen-after-sales-has-promised-delivery/) and [account managers phoning operations for order status](/discovery/why-account-managers-have-to-phone-operations-to-find-out-an-order-s-status/). Fixing exception handling reduces each of them.

## Diagnostic questions

- Can you produce a list of blocked orders with reasons without asking anyone to check their inbox?
- How many hold or exception codes are configured in your order system, and are they used?
- Who is allowed to release an order held for credit or compliance reasons?
- How long, on average, do export orders wait before they can ship?
- Which three exception types recur most often?

## Practical next actions

1. Review a month of order-related email and list every distinct reason an order was delayed.
2. Turn the list into a small set of hold codes in the order system, each with a description and an owning role.
3. Restrict release of credit and compliance holds to the roles that should make those decisions.
4. Require that requests and responses about a held order are recorded or attached on the order, not only in email.
5. Build a daily open-exceptions view by reason and age, and a monthly report of frequency by reason.
6. Pick the most frequent cross-border exception and fix it upstream, for example by capturing export details at quote stage.

## Where Mellorca fits

Mellorca helps revenue operations teams configure order holds, route exceptions to the right owners and connect CRM, order and finance systems so information is captured once. This work spans [systems implementation and integration](/services/systems-implementation-integration/) and [business automation](/services/business-automation-ai-workflows/), usually starting with an analysis of current exception email.

## Method note

This article uses Microsoft and Oracle documentation to show how order holds work in mainstream order systems. Other products use different terms, but the principle of coded, owned and role-released holds is common. The opening example is illustrative.
