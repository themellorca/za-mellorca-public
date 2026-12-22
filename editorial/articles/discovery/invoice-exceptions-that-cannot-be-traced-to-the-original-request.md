---
hub: discovery
record_id: DISC-036
slug: invoice-exceptions-that-cannot-be-traced-to-the-original-request
title: Invoice exceptions cannot be traced back to the original request
description: Matching flags the price or quantity difference, but nobody can find who asked for the purchase or approved the change. How to keep the request linked to the order and the invoice.
lead: Matching flags the price or quantity difference, but nobody can find who asked for the purchase or approved the change. How to keep the request linked to the order and the invoice.
category: Procurement & Supplier Operations
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Procurement & Supplier Operations
problem_domain: Procurement & Supplier Operations
problem_owner: Head of procurement or operations manager, with accounts payable owning the exception queue
budget_owner: Financial director or chief operating officer
sources:
  - Purchase requisition overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview
  - Accounts payable invoice matching overview - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching
  - Tax Invoices - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/tax-invoices/
related:
  - Emergency purchases that skip the order process and are never reconciled | /discovery/emergency-purchases-bypass-purchase-orders-and-stay-unreconciled/
  - Supplier performance problems never reach the buyer placing the order | /discovery/supplier-performance-records-never-reach-the-buyer-at-order-time/
  - Why procurement requests disappear into email and chat | /discovery/why-procurement-requests-disappear-into-email/
summary: Matching flags the price or quantity difference, but nobody can find who asked for the purchase or approved the change. How to keep the request linked to the order and the invoice.
layout: plain
---
An invoice from an equipment hire company arrives for R48,000. Accounts payable cannot match it. There is a purchase order for R36,000 from three months ago, but it is for a different site. The person who asked for the equipment has moved to another branch. Somebody remembers that the hire was extended by phone. Nobody can find who approved the extension, whether the original request covered it, or which budget it belongs to. The invoice sits in an exceptions folder for five weeks while AP sends emails, and the supplier starts calling.

Invoice exceptions are normal. What turns them into weeks of delay is when the trail back to the original request is broken, so nobody can tell what was asked for, by whom, and on what terms.

## What the buyer is trying to solve

Finance teams describe this in different ways: invoices on hold for weeks, AP chasing the business for approvals, suppliers complaining about late payment, exceptions that nobody owns. Underneath, the need is specific. When an invoice does not match, AP needs to see the original request, its approver, the order and the receipt in one chain, so the exception can be resolved by the right person quickly.

## How the chain is supposed to work

Most purchasing systems assume a chain of linked documents. Microsoft's [purchase requisition overview](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview) describes a requisition as an internal document that authorises purchasing to buy goods or services. It moves through review to approval, and an approved requisition is used to generate a purchase order. It notes that when requisition lines are consolidated, the requisition itself is left unchanged so that its history is preserved.

The invoice is then checked against the order and the receipt. The [accounts payable invoice matching overview](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching) describes two-way matching (invoice price against the purchase order) and three-way matching (also invoice quantity against received quantity), with price tolerances that flag a matching discrepancy when they are exceeded. Its example is simple: an order at 1.00 a unit, an invoice at 1.10, a 5 percent tolerance, and the invoice held until the discrepancy is resolved.

Matching tells AP that something is wrong. It does not tell AP why. The why lives further back, in the request: what the business asked for, the justification, the budget line and the person who approved it. If that link is missing, every discrepancy becomes an investigation.

## Where the trail breaks

In practice the chain breaks in predictable places:

- **No formal request.** The order was raised directly by a buyer from an email, so there is no record of the business need.
- **Changes by phone.** Extensions, extra quantities and price changes are agreed verbally and never reach the order.
- **One order, many invoices.** A blanket order is used for months, and nobody can tell which invoice relates to which piece of work.
- **People move on.** The requester or approver changes role, and the knowledge goes with them.
- **Invoice detail is thin.** The supplier's invoice does not quote the order number or describe the work precisely.

The last point has a South African compliance angle. SARS's guidance on [tax invoices](https://www.sars.gov.za/businesses-and-employers/tax-invoices/) requires, among other things, an accurate description of the goods or services and the quantity or volume supplied. An invoice that does not describe what was supplied clearly enough to match is harder to approve and may also be a weak basis for claiming input VAT.

## Who owns this, and why spend growth makes it urgent

The head of procurement or operations manager owns the request-to-order process. Accounts payable owns the exception queue. The budget sits with the financial director or chief operating officer. When spend grows, more suppliers, more sites and more people placing orders multiply the number of broken trails faster than AP can chase them. See also [purchase requests that arrive without enough information](/discovery/purchase-requests-that-arrive-without-enough-information-to-approve/).

## What it costs

Unresolved exceptions delay supplier payments, which damages relationships and can lose early-payment discounts. AP time goes into detective work instead of processing. Managers are asked to approve invoices they do not recognise and either refuse or approve blindly. Budgets are charged to the wrong line because nobody knows which one the request used. And the most serious cost is that genuine overcharges get paid because investigating them was too hard. The related control failures appear in [duplicate supplier invoices caught after payment](/discovery/duplicate-supplier-invoices-are-caught-after-they-are-paid/) and [invoice approvals stuck in inboxes](/impact/pain-invoice-approvals-in-inboxes/).

## Root cause

The root cause is not the matching step. It is that the request is either missing or not carried forward. If the original request, its approval and every later change are not linked to the order, matching can only report a difference; it cannot explain it.

## A practical intervention

1. **Require a request for every order above a threshold**, with the business reason, budget line and approver recorded.
2. **Link the order to the request** so AP can open one from the other.
3. **Record changes as order amendments**, never as phone agreements, with the same approval rules as the original.
4. **Ask suppliers to quote the order number** and describe the work in a way that matches the order lines.
5. **Route exceptions to the requester first**, with the full chain attached, rather than to whoever AP can reach.
6. **Code every exception by cause** and review the counts monthly to fix the upstream habit behind the top causes.

For the general design of exception routes, see [how exceptions should be designed into a workflow](/insights/how-exceptions-should-be-designed-into-a-workflow/).

## Diagnostic questions

- For your ten oldest invoices on hold, can AP open the original request for each?
- How many orders were raised without a formal request last quarter?
- When an order is changed, where is the change and its approval recorded?
- Do exceptions go to the person who asked for the purchase, or to whoever is available?

## What good looks like

Every invoice exception opens with the full chain attached: request, approver, order, amendments and receipt. The requester is asked to confirm or dispute within a set time. Most exceptions are resolved in days, and the monthly cause count shows which buying habits to fix.

## Where Mellorca fits

Mellorca helps businesses design the request-to-order-to-invoice chain in their existing purchasing and finance systems, link the documents, and set up exception routing and cause coding so that AP stops investigating and starts resolving.

## Practical next actions

1. Pull the invoices currently on hold and record, for each, whether the original request, approver and order amendments can be found.
2. Set a value threshold above which every order must start from an approved request.
3. Make the request reference a required field on purchase orders and show it on the AP exception screen.
4. Stop accepting verbal changes to orders; require an amendment with approval.
5. Write to your top suppliers asking them to quote the order number and order line descriptions on every invoice.
6. Code each exception by cause and review the top three causes with procurement every month.

## Method note

System documentation is cited to show common matching and requisition designs, not to endorse a product. VAT treatment of specific invoices should be confirmed with your tax adviser.
