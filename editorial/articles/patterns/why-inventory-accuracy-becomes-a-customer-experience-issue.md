---
hub: patterns
record_id: PAT-412
slug: why-inventory-accuracy-becomes-a-customer-experience-issue
title: Why Inventory Accuracy Becomes a Customer Experience Issue
description: When the stock a customer sees is not the stock you can ship, the customer absorbs the error. Why stock figures are promises, and how to make them reliable across channels.
lead: When the stock a customer sees is not the stock you can ship, the customer absorbs the error. Why stock figures are promises, and how to make them reliable across channels.
category: Orders, Fulfilment & Logistics
published_date: 2026-12-30
updated_date: 2026-12-30
eyebrow: Orders, Fulfilment & Logistics
pattern_family: Orders, Fulfilment & Logistics
observable_condition: Customers order and pay for items shown as in stock, then receive calls or emails offering substitutes, split deliveries, later dates or refunds because the stock was not actually available.
primary_identification: Stock figures as unguarded promises: the available figure shown to customers is not reserved at the point of sale and still includes damaged, returned or already-promised stock, so channels over-sell.
commercial_value_dimensions: Customer experience, fulfilment cost, repeat revenue, margin and consumer protection compliance risk
sources:
  - https://www.gov.za/sites/default/files/gcis_document/201409/321864670.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/321864670.pdf
  - Inventory Visibility reservations - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/inventory/inventory-visibility-reservations
related:
  - Why Sales Can Promise What Operations Cannot See | /patterns/why-sales-can-promise-what-operations-cannot-see/
  - Why returns become a cross-department investigation | /patterns/why-returns-become-a-cross-department-investigation/
  - When customers know their order is late before your team does | /patterns/when-customers-know-their-order-is-late-before-your-team-does/
summary: When the stock a customer sees is not the stock you can ship, the customer absorbs the error. Why stock figures are promises, and how to make them reliable across channels.
layout: plain
---
## Observable condition

A Johannesburg homeware retailer sells through its own website, two marketplaces and a showroom. A customer orders a dining chair set online on Thursday, pays immediately and receives a confirmation promising delivery within five working days. On Monday the warehouse discovers there are only two chairs on the shelf, not six. The rest were sold in the showroom on Saturday, and the showroom sale had not yet reached the online stock figure.

Someone in customer service now has to phone the customer. They can offer a partial delivery, a different colour, a later date or a refund. Whatever the choice, the customer who did everything right is the one who absorbs the problem. Some accept graciously. Some leave a review. Some simply never buy again.

Inside the business, the incident is logged as a stock discrepancy. Outside it, the customer experienced a broken promise.

## Realisation

The realisation is that every stock figure a business shows to a customer is a promise. "In stock", "ships tomorrow" and "available for collection" are commitments made on the strength of a number in a system. When that number is wrong, the business has promised something it cannot deliver, and the customer finds out before the business does.

Inventory accuracy is usually treated as a warehouse or finance concern: shrinkage, stock-take variances, valuation. Those matter. But the commercial damage of inaccurate stock is often felt first at the customer edge, in cancelled orders, substituted products, late deliveries and the service time spent explaining them.

In South Africa this is not only a reputation question. Section 47 of the [Consumer Protection Act, 68 of 2008](https://www.gov.za/sites/default/files/gcis_document/201409/321864670.pdf) deals with over-selling. Where a supplier accepts a reservation or commitment to supply goods on a specified date and then cannot supply them because of insufficient stock, the Act requires a refund with interest and, in many cases, compensation for costs directly incidental to the breach. The Act also states that a shortage is not beyond the supplier's control if it results from a failure to carry out ordinary or routine business matters diligently. Keeping stock records accurate is exactly such a routine matter.

**Realisation prompt:** how many orders in the past month were cancelled, split, delayed or substituted because the stock the customer saw was not actually available?

## Identification

This is a pattern of stock figures becoming customer promises without the controls that a promise needs. The visible symptom is a stream of "sorry, that item is no longer available" calls and emails. The common assumption is that the warehouse is careless or that a supplier let the business down. The structural cause is that the number customers see is not the same as the number the business can reliably fulfil from, because sales from different channels, reservations, returns and damaged stock reach the available figure at different speeds or not at all.

It is related to [why staff end up phoning around to find out what's in stock](/patterns/why-staff-end-up-phoning-around-to-find-out-whats-in-stock/), which looks at the internal effort of finding out. This pattern looks at what happens when the uncertain figure is shown to the customer as fact.

## Diagnosis

- **Several channels sell from one pool.** The website, marketplaces, showroom and sales reps each take orders, but they update the shared stock figure at different intervals.
- **Orders do not reserve stock when they are taken.** Stock is only deducted when the order is processed or picked, so two channels can sell the same last unit.
- **On-hand is shown as available.** Items that are damaged, held for quality checks, awaiting return inspection or already promised to another customer still count as sellable.
- **No buffer for uncertainty.** The business shows the last unit as available even when it knows the figure is often out by one or two.
- **Delivery dates are not linked to stock.** Promise dates are fixed in the website template rather than calculated from what is actually on hand or on order.

Vendor documentation describes the mechanism clearly. [Microsoft's guidance on soft reservations in Dynamics 365 Inventory Visibility](https://learn.microsoft.com/en-us/dynamics365/supply-chain/inventory/inventory-visibility-reservations) explains that when at least two systems take orders, the last unit of stock can be booked twice unless every order channel makes an immediate reservation against a single source of truth for available stock. [Shopify's help page on selling when out of stock](https://help.shopify.com/en/manual/products/inventory/getting-started-with-inventory/selling-when-out-of-stock) shows the other side: by default a tracked product cannot be bought once stock reaches zero, but merchants can switch on continued selling, which is useful for pre-orders and risky when the stock figure is not trusted.

## Commercial impact

The commercial value at stake is customer experience, fulfilment cost, revenue and compliance risk.

Each broken stock promise creates work: a cancellation, a refund, a call, perhaps a substitute shipment or a split delivery with its extra courier cost. The Impact note on [an online store showing unavailable stock](/impact/online-store-showing-unavailable-stock-refunds-support-customer-disappointment-cost/) describes the refunds and support load that follow.

Revenue is lost beyond the single order. A customer who was let down is less likely to return, and public reviews spread the experience to customers who never placed an order.

Margin suffers when the business compensates with discounts or express shipping to recover the relationship.

Compliance risk follows from the Consumer Protection Act duties described above: refunds with interest and possible compensation where the shortage stems from routine failures in the business's own processes.

There is also a quieter cost. Sales and service staff who have been burned by wrong stock figures stop trusting the system and start checking by hand before every promise, which slows every sale.

## Common misidentification

The usual response is a full stock-take and a warning to the warehouse. That corrects the numbers for a week, but if channel updates, reservations and stock statuses are not fixed, the gap reopens.

Another is to hide stock levels from customers altogether. That removes the visible promise but not the underlying problem, and customers still expect delivery dates that the business cannot reliably meet.

A third is to blame the marketplace or the e-commerce platform. Most platforms handle stock correctly if they receive correct and timely figures. The weakness usually sits in how the business feeds them.

## Possibility

In a better state, the business separates what is physically on hand from what is genuinely available to promise. Every channel reserves stock at the moment an order is taken. Damaged, quarantined and returned items are held in their own status until they are cleared. Fast-moving or high-value lines carry a small safety buffer on the customer-facing figure. Delivery dates are calculated from stock and inbound orders rather than fixed. When a shortfall does occur, the customer is told immediately, with options, instead of discovering it after the promised date.

The discovery note on [why reserved stock keeps showing as available to sell](/discovery/why-reserved-stock-keeps-showing-as-available-to-sell/) sets out one of the most common gaps in more detail.

## Intervention

Start from the customer's side. Trace the stock promises that failed recently and find out, for each, why the figure the customer saw was wrong.

## Practical next actions

1. **Review last month's failed promises.** Pull every order that was cancelled, substituted, split or delayed for stock reasons and record the cause of each.
2. **Map how each channel updates stock.** For the website, marketplaces, showroom and reps, note when a sale reduces the available figure: immediately, hourly, nightly or at picking.
3. **Reserve at the point of sale.** Make every channel reduce available stock when the order is accepted, not when it is picked.
4. **Separate on-hand from available.** Create distinct statuses for damaged, held, returned and reserved stock so that only genuinely sellable units are shown to customers.
5. **Set buffers for risky lines.** For items that often show variances, hold back a small quantity from the customer-facing figure until accuracy improves.
6. **Tell customers early.** Agree a standard: when stock is found short, the customer hears within one working day, with a clear choice of options.

## Diagnostic questions

- How often does a customer order something that turns out not to be available?
- How quickly does a sale in one channel reduce the stock shown in every other channel?
- Do damaged, returned or reserved items still appear as available to customers?
- Are your delivery promises calculated from stock, or fixed regardless of it?
- Who tells the customer when a promise cannot be kept, and how soon?

## Article summary

A stock figure shown to a customer is a promise, and when it is wrong the customer pays for the business's information gap with cancelled orders, late deliveries and wasted time. In South Africa, over-selling also carries refund and compensation duties under the Consumer Protection Act. Reserving stock at the point of sale, separating on-hand from available and telling customers early turns inventory accuracy into a better customer experience. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where your stock promises break and how Mellorca may be able to help.
