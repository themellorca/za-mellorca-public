---
hub: patterns
record_id: PAT-434
slug: why-teams-discover-stock-shortages-too-late
title: Why Teams Discover Stock Shortages Too Late
description: The shortage was visible weeks earlier in open orders, delayed purchase orders and rising sales. A weekly stock check only showed what was on the shelf, so it was found when a customer was waiting.
lead: The shortage was visible weeks earlier in open orders, delayed purchase orders and rising sales. A weekly stock check only showed what was on the shelf, so it was found when a customer was waiting.
category: Procurement, Suppliers & Inventory
published_date: 2027-01-02
updated_date: 2027-01-02
eyebrow: Procurement, Suppliers & Inventory
pattern_family: Procurement, Suppliers & Inventory
observable_condition: Shortages are first noticed when a customer orders or a picker finds an empty shelf, even though open orders, late purchase orders and rising sales showed the shortfall coming.
primary_identification: Stock monitored by quantity on hand in periodic manual reviews instead of projected availability with lead times, reorder rules and alerts.
commercial_value_dimensions: Lost sales, margin lost to urgent freight and premium buying, working capital, customer retention and buyer capacity
sources:
  - https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-availability-overview | https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-availability-overview
  - https://www.odoo.com/documentation/17.0/applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules.html | https://www.odoo.com/documentation/17.0/applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules.html
  - https://learn.microsoft.com/en-us/dynamics365/business-central/production-how-to-run-mps-and-mrp | https://learn.microsoft.com/en-us/dynamics365/business-central/production-how-to-run-mps-and-mrp
summary: The shortage was visible weeks earlier in open orders, delayed purchase orders and rising sales. A weekly stock check only showed what was on the shelf, so it was found when a customer was waiting.
layout: plain
---
## Observable condition

A Johannesburg wholesaler of plumbing fittings keeps around two thousand product lines. The buyer reviews stock every Monday by exporting a stock report to a spreadsheet and scanning for items that look low. Between Mondays, nobody looks. On a Thursday, a contractor orders two hundred brass elbows for a housing project. The system shows forty on hand. The buyer orders more, but the supplier's lead time is three weeks, and the contractor buys elsewhere.

When the team looks back, the signs were there. The forty units were already promised to two other open orders. A purchase order placed earlier had been delayed by the supplier, and nobody had noticed. Sales of the item had doubled over the past two months as the housing project ramped up. The information to see the shortage coming existed, spread across the stock report, open sales orders, open purchase orders and sales history. Nobody had put it together in time.

## Realisation

The realisation is that shortages are rarely sudden. They are usually discovered late. Stock runs down along a path that could be seen in advance: demand already on order, supply already expected, lead time already known. A weekly look at quantity on hand sees only where stock is today, not where it is heading.

Discovery at the point of sale, when a customer is waiting, is the most expensive moment to learn about a shortage. The options are then limited to apologising, splitting the delivery, paying for urgent freight or losing the order.

**Realisation prompt:** when you last ran out of a fast-moving item, how far in advance could the shortage have been seen if someone had combined open orders, incoming supply and lead time?

## Identification

This is a pattern of stock monitoring based on current quantity instead of projected availability. The symptoms are shortages first noticed by sales staff or customers, frequent urgent orders and expediting, items shown as in stock that are already committed, and a buyer who relies on a weekly review and personal memory of which items move. The common assumption is that suppliers are unreliable or demand is unpredictable. The structural cause is that the business does not calculate, and does not get alerted to, when each item will fall below what it needs given known demand, known supply and supplier lead time.

It overlaps with the live pattern on [staff phoning around to find out what is in stock](/patterns/why-staff-end-up-phoning-around-to-find-out-whats-in-stock/), which concerns current visibility. This article concerns timing: seeing tomorrow's shortage today.

## Diagnosis

- **Monitoring uses quantity on hand.** The report shows what is on the shelf, not what is already promised to open orders.
- **Incoming supply is not tracked against dates.** Purchase orders exist, but late deliveries are not flagged until the stock is needed.
- **Lead times are not recorded.** The buyer knows roughly how long each supplier takes, but the system does not use it to decide when to reorder.
- **Reviews are periodic and manual.** A weekly spreadsheet scan cannot react to a large order placed on a Thursday.
- **Demand changes are not signalled.** A rise in sales of an item is visible in history but does not prompt anyone to adjust reorder levels.

Inventory software is designed to look ahead. Microsoft's guidance on [availability overviews in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-availability-overview) separates quantity on hand from projected available balance, defined as quantity on hand plus scheduled receipts minus gross requirements, and shows availability by event and by period so a buyer can see when an item will run short. Odoo's documentation on [reordering rules](https://www.odoo.com/documentation/17.0/applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules.html) describes keeping forecasted stock between a minimum and maximum, triggering replenishment automatically when the forecast falls below the minimum, and using vendor lead times to work out when an order must be placed. Microsoft's guidance on [running planning in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/production-how-to-run-mps-and-mrp) describes net change planning, which reacts to changes in sales orders, purchase orders and stock levels, and action messages that suggest new, changed or rescheduled orders.

## Commercial impact

The commercial value at stake is revenue, margin, customer retention and procurement capacity.

A shortage discovered at the point of sale often costs the sale. Trade customers with deadlines buy from whoever has stock, and some do not come back.

Late discovery also costs margin. Urgent freight, premium prices from alternative suppliers and split deliveries all add cost that planned replenishment would have avoided.

Procurement capacity is consumed by expediting. A buyer who spends the week chasing urgent orders has no time to negotiate, compare suppliers or review reorder levels, so the next shortage is just as likely.

The common response, holding more stock of everything, ties up working capital and still does not prevent shortages of the items whose demand changed.

## Common misidentification

One misreading is that the supplier is the problem. Late deliveries do happen, but a late purchase order that nobody tracked is an internal visibility gap.

Another is that demand is too unpredictable to plan. Much of the demand that causes shortages is already on open orders or visible in recent sales trends.

A third is that the buyer needs to review stock more often. Daily manual reviews of two thousand items are not realistic. The system needs to do the watching and tell the buyer which items need attention.

## Possibility

In a better state, each important item has a reorder level, a lead time and a preferred supplier recorded in the system. Availability is calculated forward, taking open orders and expected deliveries into account. When an item's projected stock will fall below its reorder level within its lead time, the buyer is alerted or a draft purchase order is created. Late purchase orders are flagged as soon as they pass their expected date. Reorder levels are reviewed regularly against recent demand. Sales staff can see projected availability before promising a date.

## Intervention

Begin with the items that matter most. List the fifty items that caused the most shortages, urgent orders or lost sales in the past six months. For each, record the supplier lead time and a sensible reorder level, then set up projected availability and alerts for those items first. The [inventory and order operations](/topics/inventory-and-order-operations/) topic page collects related patterns, and our [business automation service](/services/business-automation/) helps businesses configure replenishment rules and alerts so shortages are seen while there is still time to act.

## Practical next actions

1. **List recent shortages.** Identify the items that ran short in the past six months and what each shortage cost.
2. **Record lead times.** Capture the actual supplier lead time for each important item in the system.
3. **Switch to projected availability.** Monitor stock as on hand plus expected supply minus open demand, not quantity on hand alone.
4. **Set reorder rules.** Configure minimum levels and replenishment triggers for your most important items.
5. **Flag late supply.** Alert the buyer when a purchase order passes its expected receipt date.
6. **Review levels quarterly.** Adjust reorder levels when demand for an item changes.

## Common questions

### Do we need full planning software to see shortages earlier?

Not necessarily. Many inventory and accounting systems already calculate projected availability and support reorder rules. The first step is recording lead times and reorder levels for the items that matter.

### Will reorder rules lead to overstocking?

They can if the levels are set too high. Starting with your most important items and reviewing the levels against actual demand keeps stock in proportion.

### How do we handle items with very irregular demand?

For irregular items, ordering against confirmed sales orders is often better than a fixed reorder level. Projected availability still shows when committed demand exceeds stock and expected supply.

## Diagnostic questions

- Who usually discovers a stock shortage first: the buyer, sales or the customer?
- Does your stock report show what is already promised to open orders?
- Are supplier lead times recorded in your system for your key items?
- Are you alerted when a purchase order is late?
- How many urgent orders did you place last month?

## Article summary

When stock is monitored by what is on the shelf today, shortages are found when a customer is waiting and the options are expensive. Calculating projected availability from open orders, expected supply and supplier lead times, and letting the system flag items before they run short, gives the business time to replenish at normal cost. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where the constraint sits and how Mellorca may be able to help.
