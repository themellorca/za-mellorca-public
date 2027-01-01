---
hub: patterns
record_id: PAT-420
slug: the-operational-cost-of-not-knowing-where-an-order-is
title: The Operational Cost of Not Knowing Where an Order Is
description: Once a box leaves the dock, the system just says shipped. Finding it means a dispatch book, three courier portals and a call to the driver, repeated many times a week.
lead: Once a box leaves the dock, the system just says shipped. Finding it means a dispatch book, three courier portals and a call to the driver, repeated many times a week.
category: Orders, Fulfilment & Logistics
published_date: 2027-01-01
updated_date: 2027-01-01
eyebrow: Orders, Fulfilment & Logistics
pattern_family: Orders, Fulfilment & Logistics
observable_condition: After dispatch the system only says shipped; locating an order means checking a dispatch book, logging into courier portals or phoning the driver, often involving several people per query.
primary_identification: Shipment information outside the order record: carrier, tracking number and delivery status are not captured on the shipment, so the business loses visibility once goods leave the building.
commercial_value_dimensions: Staff capacity, customer experience, delivery reliability, planning accuracy and courier performance management
sources:
  - Track packages - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-track-packages
  - https://help.shopify.com/en/manual/orders/status-tracking/add-tracking-numbers | https://help.shopify.com/en/manual/orders/status-tracking/add-tracking-numbers
  - https://help.shopify.com/en/manual/fulfillment/setup/order-status-page/order-tracking | https://help.shopify.com/en/manual/fulfillment/setup/order-status-page/order-tracking
  - How to Set Up Shipping Agents - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-to-set-up-shipping-agents
related:
  - The Cost of Delayed Order-to-Operations Handoffs | /patterns/the-cost-of-delayed-order-to-operations-handoffs/
  - The Pattern Behind Repeated Delivery Status Enquiries | /patterns/the-pattern-behind-repeated-delivery-status-enquiries/
  - When Customer Communications Lag Behind Fulfilment Events | /patterns/when-customer-communications-lag-behind-fulfilment-events/
summary: Once a box leaves the dock, the system just says shipped. Finding it means a dispatch book, three courier portals and a call to the driver, repeated many times a week.
layout: plain
---
## Observable condition

A Pretoria supplier of office furniture and stationery sells to schools, small offices and government departments. Orders are captured in the accounting system, picked in the warehouse, and handed to one of three couriers or to the company's own bakkie for local drops. Once a box leaves the dock, the system shows the order as shipped and nothing more.

When a school principal phones to ask where the chairs are, the sales rep asks the warehouse, the warehouse checks the dispatch book for the courier and waybill number, and somebody logs on to the courier's website to look it up. If the order went in two parts, the search happens twice. If it went on the company's own vehicle, the only way to know is to phone the driver. A simple question takes four people and twenty minutes, and the answer is often "we think it is on the way."

## Realisation

The realisation is that an order's location is information the business already has, scattered across a dispatch book, courier portals and a driver's phone. Because none of it is joined to the order record, every location question becomes a small investigation. The cost is not one call; it is the same investigation repeated many times a week by people whose time is meant for selling, picking and planning.

Not knowing where an order is also affects decisions inside the business. Planners cannot tell which deliveries are at risk of missing a deadline. Finance cannot tell which shipments are delivered and ready to bill. Managers cannot see which couriers perform well.

**Realisation prompt:** if you opened any shipped order in your system now, could you see which carrier has it, its tracking number and its last known status without asking anyone?

## Identification

This is a pattern of shipment information held outside the order record. The visible symptoms are internal phone chains to locate orders, staff logging into several courier portals, waybill numbers written in books or spreadsheets, and vague answers to customers. The common assumption is that the couriers are the problem. The structural cause is that the carrier, tracking number and delivery status are not stored against the order, so the system stops knowing anything once goods leave the building.

It sits close to the condition described in [the true status of an order spread across several systems](/patterns/when-the-true-status-of-an-order-is-spread-across-several-systems/). This article looks specifically at the period after dispatch, when the order is physically moving and the business has the least visibility of it.

## Diagnosis

- **Tracking numbers are not captured on the shipment.** Waybill numbers live in a dispatch book or spreadsheet, not in the order or shipment record.
- **Carriers are not set up in the system.** Without carrier records, the system cannot link a tracking number to the right courier's tracking page.
- **Split shipments are not distinguished.** When an order travels in several parts, nobody can tell which part is where.
- **Own-fleet deliveries leave no trace.** Local deliveries on the company's vehicles have no status at all until the driver returns.
- **Status does not flow back.** Even when tracking exists, delivery events stay on the courier's site and never update the order.

Business and commerce systems already provide places to hold this information. [Microsoft's Business Central guidance on tracking packages](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-track-packages) describes setting up shipping agents and then entering the package tracking number on a posted sales shipment, so that staff can open the carrier's tracking service directly from the shipment, invoice, credit memo or return receipt; the guidance notes this information is useful, for example, when providing customer service. Its companion page on [setting up shipping agents](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-to-set-up-shipping-agents) explains that each courier can be given an internet address for automatic package tracking, a list of services and a shipping time per service, and that the shipping time is included in order promising for the order line. [Shopify's help documentation on adding tracking numbers](https://help.shopify.com/en/manual/orders/status-tracking/add-tracking-numbers) explains that tracking can be added when an order is fulfilled or afterwards, that one order can carry several tracking numbers, and that a tracking URL can be entered for carriers the platform does not support. Its page on [order tracking](https://help.shopify.com/en/manual/fulfillment/setup/order-status-page/order-tracking) notes that when a shipping label is bought in the admin, the tracking number and carrier are added automatically, while third-party fulfilment services add tracking only if they provide it.

## Commercial impact

The commercial value at stake is staff capacity, customer experience, delivery reliability and planning accuracy.

Each location query costs the time of several people. Spread across a week, the internal chasing can consume hours that would otherwise go on sales, picking or account management.

Customers who receive vague answers lose confidence. For institutional buyers such as schools or departments with fixed installation dates, uncertainty about delivery can affect whether they order from you again.

Late deliveries are discovered late. When nobody can see that a shipment has stalled at a depot, the business finds out from the customer instead of acting in time to send a replacement or warn them.

Courier decisions are made on impressions. Without recorded delivery events, the business cannot compare carriers on reliability or speed, and keeps using whichever one feels easiest.

## Common misidentification

The usual response is to switch couriers. A better courier may lose fewer parcels, but if its tracking numbers still live in a dispatch book, the business is no better informed.

Another response is to give the warehouse a list of courier logins so anyone can look things up. That spreads the searching, but it does not remove it.

A third is to assume visibility requires an expensive logistics platform. Many businesses can close most of the gap simply by capturing carrier and tracking details on every shipment in the system they already use.

## Possibility

In a better state, every shipment record holds the carrier, service level and tracking number from the moment it is dispatched. Anyone looking at the order can open the tracking page in one step, or see the latest status pulled back from the carrier. Split shipments show each part separately. Own-fleet deliveries record a status when they are completed. Shipments that have not moved for longer than expected are flagged before the customer calls. The pattern on [customers knowing their order is late before your team does](/patterns/when-customers-know-their-order-is-late-before-your-team-does/) describes the cost of the opposite state.

## Intervention

Start with capture. Make carrier and tracking number mandatory fields at dispatch, set up each courier in the system with its tracking address, and add a simple completion step for own-fleet drops. Once the data is in the order record, consider bringing carrier status updates back automatically. The [inventory and order operations](/topics/inventory-and-order-operations/) topic page collects related patterns, and our [systems implementation and integration service](/services/systems-implementation-integration/) helps businesses connect courier data to their order and accounting systems.

## Practical next actions

1. **Count the queries.** For one week, log every internal or customer request to find out where an order is, and how long each took to answer.
2. **Set up your carriers.** Create a record for each courier in your order or accounting system, including its tracking web address.
3. **Capture tracking at dispatch.** Require a carrier and tracking number on every shipment before it is marked as shipped.
4. **Record own-fleet deliveries.** Give drivers a simple way to mark local deliveries as completed, with the time.
5. **Bring status back.** Where your carriers or platform support it, pull delivery events back into the order record automatically.
6. **Flag stalled shipments.** Set a rule that highlights shipments without a status change for longer than the normal transit time.

## Common questions

### Our couriers each have their own portal. Do we need to integrate with all of them?

Not at first. Capturing the carrier and tracking number on each shipment already lets staff open the right tracking page from the order. Automatic status updates can be added later for the carriers you use most.

### What about orders we deliver ourselves?

Treat your own vehicles as a carrier. A simple mobile completion step for drivers gives those orders a delivered status and time, which is enough to answer most questions.

### Is this worth doing if we only ship a few dozen orders a day?

Often yes, because each untracked order can still cost several people's time when a customer asks about it. The setup work is small compared with the repeated searching it removes.

## Diagnostic questions

- Where are waybill and tracking numbers recorded today?
- How many people are usually involved in answering "where is my order"?
- Can you tell which shipments have stalled without being told by the customer?
- Do split shipments show separately against the order?
- Can you compare your couriers on delivery time using your own data?

## Article summary

When the business loses sight of an order once it leaves the dock, every location question becomes an investigation involving several people, delays are found by customers first, and courier choices rest on impressions. Capturing carrier and tracking details on every shipment, recording own-fleet deliveries and bringing status back into the order record gives everyone the same answer in seconds. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where your shipment information lives and how Mellorca may be able to help.
