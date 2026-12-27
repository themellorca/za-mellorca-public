---
hub: impact
record_id: CPS-368
slug: employees-buying-outside-approved-suppliers-difficult-purchasing-lost-buying-power-cost
title: Buying Around the System: The Cost of Purchases Outside Approved Suppliers
description: When ordering from approved suppliers takes forms, quotes and waiting, staff buy wherever is quickest. Spending scatters across dozens of vendors, negotiated discounts go unused and the business loses the volume that gave it bargaining power.
lead: When ordering from approved suppliers takes forms, quotes and waiting, staff buy wherever is quickest. Spending scatters across dozens of vendors, negotiated discounts go unused and the business loses the volume that gave it bargaining power.
category: Operations
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Operations
commercial_domain: Operations
primary_pain: Employees buy from unapproved suppliers because the approved purchasing route is slow and difficult
primary_cost_mechanism: Prices paid above negotiated terms, lost volume discounts and rebates, extra processing of many small supplier transactions, and quality, safety and VAT risk from ad hoc purchases
sources:
  - Procurement catalogs overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/procurement-catalogs
  - Record special purchase prices and discounts - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/purchasing-how-record-purchase-price-discount-payment-agreements
related:
  - Growth on Unconnected Systems: Why Integration Problems Get Pricier With Scale | /impact/business-growth-on-systems-not-designed-to-work-together-integration-scaling-cost/
  - New Branches, Old Habits: The Cost of Copying Inconsistent Processes as You Expand | /impact/opening-new-branches-copying-inconsistent-processes-scaling-bad-operations-cost/
  - Growth That Adds Admin Faster Than Output: The Margin Cost of Complexity | /impact/business-growth-administration-outpacing-productive-capacity-margin-cost/
summary: When ordering from approved suppliers takes forms, quotes and waiting, staff buy wherever is quickest. Spending scatters across dozens of vendors, negotiated discounts go unused and the business loses the volume that gave it bargaining power.
layout: plain
---
## Eleven suppliers for the same gloves

A Gqeberha food-processing company negotiated a supply agreement for protective gloves, hairnets and cleaning chemicals with one wholesaler, at a volume discount and on 30-day account terms. Eighteen months later a new financial manager runs a report of all payments to suppliers. The same gloves have been bought from eleven different businesses: the contracted wholesaler, three hardware stores, two online marketplaces, a pharmacy near the factory and several suppliers paid by petty cash or on a supervisor's company card. Prices for the same box range across nearly double. The wholesaler's volume fell below the discount threshold in the second year and its rebate quietly stopped. Supervisors were not trying to break rules. Ordering from the wholesaler meant completing a requisition form, emailing the buyer, waiting for a purchase order and then waiting for delivery. The hardware store was five minutes away.

## Why staff buy around the process

Off-contract buying is often treated as a discipline problem. More often it is a design problem. People buy outside approved suppliers when the approved route is slower or harder than the alternative, and when nothing in the process makes the approved option the easy one. Typical causes include:

- **One process for every purchase.** A R300 box of consumables needs the same form, quote and approval as a R300,000 machine.
- **No catalogue.** Staff do not know which suppliers or products are approved, so they search the internet or ask a colleague.
- **Slow approvals.** Requests wait for a single busy approver, so urgent needs are met with a card or cash.
- **Too many payment routes.** Company cards, petty cash, expense claims and cash-on-delivery all bypass the purchase order system.
- **Agreements nobody can see.** Prices and discounts negotiated by the owner or buyer sit in an email or a filing cabinet, not in the system where orders are placed.

## What the systems can already do

The tools to make the approved route the easy route are widely available. Microsoft's documentation on [procurement catalogues in Dynamics 365 Supply Chain Management](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/procurement-catalogs) describes catalogues of approved items and services from which employees create purchase requisitions, with policy rules controlling which categories and products each part of the organisation can order. Smaller businesses can do something similar with simpler tools. In Business Central, for example, the documentation on [recording special purchase prices and discounts](https://learn.microsoft.com/en-us/dynamics365/business-central/purchasing-how-record-purchase-price-discount-payment-agreements) explains how agreed vendor prices, quantity-based line discounts and invoice discounts above a minimum value are applied automatically when purchase documents are created. If orders do not go through that system, the agreed terms cannot be applied.

The point is not that every business needs an enterprise procurement suite. A short list of approved suppliers, a simple catalogue of common items and a fast path for low-value purchases solve much of the problem.

## How scattered buying becomes money

The figures below are illustrative, for a business spending about R2.4 million a year on consumables, maintenance spares, protective equipment and office supplies. They are assumptions, not benchmarks.

### Paying above the agreed price

If 40% of that spend, or R960,000, is bought outside approved suppliers at an average of 12% above the negotiated price, the business pays about R115,000 a year more than it needed to.

### Losing volume discounts and rebates

Supplier discounts and rebates often depend on volume. When spending scatters, the business may fall below the threshold. A 3% rebate lost on R1.44 million of contracted spend is R43,000 a year, and weaker volumes reduce leverage at the next negotiation.

### Processing many small suppliers

Each extra supplier means more invoices, card slips, expense claims and reconciliations. If finance handles 150 extra small transactions a month at ten minutes each and R350 an hour of loaded staff cost, that is about R105,000 a year.

### Quality, safety and tax risk

Items bought ad hoc may not meet food-safety, health and safety or specification requirements. Receipts from informal suppliers may not be valid tax invoices, so VAT cannot be claimed. Spending is also harder to audit when it is spread across cards and petty cash.

## Why it is tolerated

Each off-contract purchase is small and solves an immediate problem, so it feels sensible. The cost appears only when spending is added up by supplier and item, which few small businesses do. Managers often see the workaround as initiative, and procurement rules feel like bureaucracy. Without measures of [supplier performance](/impact/supplier-performance-not-measured/) or a clear view of spend by category, nobody can show what the scatter costs.

## The commercial trigger point

Common triggers are a supplier withdrawing a discount because volumes fell, an audit or VAT review that finds invalid receipts, a safety incident involving a non-standard product, or a new financial manager producing a spend-by-supplier report for the first time. A margin squeeze that forces a hard look at overheads is another.

## What better looks like

A business that manages this well makes the approved route the fastest route. Common items are in a short catalogue with agreed prices loaded into the purchasing or accounting system. Purchases below a set value from approved suppliers need little or no approval, while larger or unusual purchases follow a proper process, in line with the principles in [why approval processes become bottlenecks](/insights/why-approval-processes-become-bottlenecks/). Company cards and petty cash are limited to defined categories. Spend is reviewed by supplier and category each quarter, and recurring off-contract purchases are treated as a signal to add an item or supplier to the catalogue rather than a reason to punish someone. Simple purchasing workflows of this kind are a practical use of [business automation](/services/business-automation/), and the financial side is covered across [finance and revenue operations](/topics/finance-and-revenue-operations/).

## Practical next actions

1. **Run a spend-by-supplier report.** Include card, petty cash and expense claim spending, not only purchase orders.
2. **Group spending by item category.** Identify where the same item is bought from several suppliers at different prices.
3. **Load agreed prices into your system.** Make negotiated prices and discounts visible where orders are placed.
4. **Create a fast path for small purchases.** Set a value limit below which approved-supplier orders need minimal approval.
5. **Publish a short catalogue.** List approved suppliers and common items so staff know where to buy.
6. **Review off-contract spend quarterly.** Use patterns to improve the catalogue and renegotiate with suppliers.

## Common questions

### Should we ban purchases outside approved suppliers?

An outright ban usually pushes buying underground. It works better to make approved suppliers the easiest option and to allow documented exceptions for genuine emergencies.

### How many suppliers should a small business have per category?

There is no fixed number, but one or two approved suppliers for each common category usually balances price leverage with continuity. The aim is to stop the same items being bought from many places without reason.

### Do we need procurement software to fix this?

Not always. Many accounting and ERP systems already support vendor price lists and purchase orders, and a simple catalogue with clear limits can deliver most of the benefit.
