---
hub: patterns
record_id: PAT-414
slug: why-sales-can-promise-what-operations-cannot-see
title: Why Sales Can Promise What Operations Cannot See
description: A delivery date is a claim on stock and capacity. When salespeople cannot see what is already committed, and their promises reserve nothing, several sensible commitments collide on the same week.
lead: A delivery date is a claim on stock and capacity. When salespeople cannot see what is already committed, and their promises reserve nothing, several sensible commitments collide on the same week.
category: Orders, Fulfilment & Logistics
published_date: 2026-12-31
updated_date: 2026-12-31
eyebrow: Orders, Fulfilment & Logistics
pattern_family: Orders, Fulfilment & Logistics
observable_condition: Several salespeople each promise delivery dates that look reasonable against on-hand stock, and operations discovers days later that the promises together exceed available stock and capacity.
primary_identification: Promises that do not consume capacity: sales sees on-hand rather than available-to-promise figures, and accepted dates are not recorded as reservations, so each new promise draws on the same apparently free capacity.
commercial_value_dimensions: Revenue, customer trust, recovery cost and margin, order prioritisation and sales-operations working relationship
sources:
  - Calculate order promising dates - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-to-calculate-order-promising-dates
  - Get an availability overview - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-availability-overview
  - https://www.gov.za/sites/default/files/gcis_document/201409/321864670.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/321864670.pdf
related:
  - When customers know their order is late before your team does | /patterns/when-customers-know-their-order-is-late-before-your-team-does/
  - When Fulfilment Capacity Depends on Spreadsheet Trackers | /patterns/when-fulfilment-capacity-depends-on-spreadsheet-trackers/
  - Why Inventory Accuracy Becomes a Customer Experience Issue | /patterns/why-inventory-accuracy-becomes-a-customer-experience-issue/
summary: A delivery date is a claim on stock and capacity. When salespeople cannot see what is already committed, and their promises reserve nothing, several sensible commitments collide on the same week.
layout: plain
---
## Observable condition

A Cape Town manufacturer of shopfittings has four sales representatives. On the same Tuesday, three of them tell different customers that a run of display units can be ready in two weeks. Each checked the stock screen, saw enough board and fittings on hand, and knew the factory usually turns an order around in that time. Each was right on their own terms.

None of them could see the others' promises. The board on hand was enough for one order, not three. The factory had already committed most of the next fortnight to a large retail rollout that had been agreed by the managing director over the phone and was not yet on the system. By Friday the production manager is ranking orders by who will shout loudest, and two customers will hear that their units are late before they have even been started.

## Realisation

The realisation is that a delivery promise is a claim on future capacity and stock. When a salesperson commits to a date, they are effectively reserving materials, machine time and dispatch space. If that reservation is not recorded anywhere operations plans from, every new promise is made against the same apparently free capacity, and the overload only becomes visible when the work arrives.

The problem runs in both directions. Sales cannot see what operations already knows: committed production slots, stock already earmarked, replenishment dates and handling time. Operations cannot see what sales has already said. Each side works from a different picture, and the customer is the one who finds out where they disagree.

Under the [Consumer Protection Act, 68 of 2008](https://www.gov.za/sites/default/files/gcis_document/201409/321864670.pdf), section 19 makes delivery on the agreed date and time, or otherwise within a reasonable time, an implied condition of a consumer transaction. A business-to-business contract may set its own terms, but for many SMEs a date given by a salesperson is still the date the customer holds them to.

**Realisation prompt:** when a salesperson gives a customer a date, where is that commitment recorded so that the next salesperson, and the people who will do the work, can see it?

## Identification

This is a pattern of promises that do not consume capacity. The visible symptom is a cluster of orders that were each reasonable alone but cannot all be met, discovered by operations days after the promises were made. The common assumption is that sales overpromise or that operations are slow. The structural cause is that the information needed to make a sound promise, and the record of promises already made, sit on opposite sides of the business.

Two live patterns are close to this. [Why sales and operations disagree about what was promised](/patterns/why-sales-and-operations-disagree-about-what-was-promised/) deals with the content of a promise being lost or garbled on its way to operations. Other pages deal with customer expectations going missing at handover. This pattern is about the moment of promising: sales committing without seeing existing load, and those commitments not reducing what the next person sees as available. The discovery note on [quoted delivery dates not checked against capacity](/discovery/quoted-delivery-dates-are-not-checked-against-capacity/) examines one part of it in an export context.

## Diagnosis

- **Sales sees on-hand, not available.** The stock screen shows what is physically present, not what is left after existing orders and reservations.
- **Quotes and promises do not reserve.** A promised date is written on a quote or in an email, so it does not reduce the capacity or stock shown to anyone else.
- **Lead times are fixed rules of thumb.** "Two weeks" is used regardless of the current queue, replenishment dates or handling time.
- **Senior deals bypass the system.** Large or strategic orders agreed by owners or directors reach operations late, consuming capacity nobody else knew was gone.
- **Operations' knowledge stays in operations.** Planned production, expected receipts and handling times are known to the planner but never made visible at the point of sale.

Business software makes the distinction explicit. [Microsoft's Business Central guidance on availability](https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-availability-overview) separates quantity on hand from projected available balance, which adds scheduled receipts and subtracts demand already on sales and transfer orders. Its [documentation on calculating order promising dates](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-to-calculate-order-promising-dates) describes available-to-promise, based on unreserved stock and planned receipts, and capable-to-promise, which works out when missing quantities could be produced or bought, and it adds warehouse handling and shipping time to reach a delivery date. Accepting the date creates a reservation, so the promise consumes what it relies on.

## Commercial impact

The commercial value at stake is revenue, customer trust, margin and the working relationship between sales and operations.

Each promise that cannot be met costs something to recover: expediting materials, overtime, split deliveries or price concessions. Some customers cancel. Others stay but stop believing dates, and start ordering earlier or from a second supplier.

The business also loses the ability to choose which orders to prioritise. When the overload is discovered late, priority is set by urgency and noise rather than by margin, strategic value or the customer's real deadline.

Internally, the cost is distrust. Sales feel operations cannot deliver; operations feel sales promise anything. Both start keeping private buffers and checking by hand before every promise, which consumes time and makes the official picture even less reliable.

## Common misidentification

The usual response is to tell sales to check with operations before every promise. That slows every quote and depends on the planner being free, and it still does not record the promise once given.

Another is to pad every lead time. Longer quoted dates lose competitive orders and still fail when several large orders land together.

A third is to treat it as a sales discipline problem. Salespeople are usually making sensible promises from the information they can see; the information is the problem.

## Possibility

In a better state, the person making a promise sees available-to-promise stock and current capacity, not just what is on the shelf. A promise, once given, is recorded as a reservation or provisional booking that the next salesperson and the planner can see. Lead times are calculated from the current load and replenishment dates rather than fixed. Strategic deals enter the same system as everyone else's, even if they are entered by the owner. Operations publish their committed load and handling times so that sales are not guessing.

The [sales and customer operations](/topics/sales-and-customer-operations/) topic page gathers related guidance on how promises are made and kept.

## Intervention

Start with recent late orders and work backwards to the moment each date was promised. Note what the salesperson could see and what operations already knew. The gap between the two lists is what needs to be connected. Our [systems implementation and integration service](/services/systems-implementation-integration/) helps businesses link quoting and order entry to stock and capacity so that promises draw on the same picture operations plans from.

## Practical next actions

1. **Trace recent late orders.** For each, record when and by whom the date was promised and what information they used.
2. **Show available, not on-hand.** Change the stock view sales use to show what is left after existing orders and reservations.
3. **Record promises as bookings.** Make an accepted quote or verbal commitment create a provisional reservation that others can see.
4. **Replace fixed lead times.** Calculate quoted dates from current load, replenishment dates and handling time.
5. **Route every deal through one place.** Ensure orders agreed by owners or directors are entered as promptly as everyone else's.
6. **Publish committed capacity.** Give sales a simple weekly view of how much production or dispatch capacity is already taken.

## Common questions

### Is this not simply a matter of sales checking with operations first?

Checking helps once, but it does not record the promise, so the next salesperson sees the same apparently free capacity. The lasting fix is for promises to be recorded where both sides plan from.

### What is the difference between stock on hand and stock available to promise?

On hand is what is physically there now. Available to promise takes away what is already committed to other orders and adds what is due to arrive, so it shows what can still be offered to a new customer.

### Do we need manufacturing planning software to do this?

Not necessarily. The essential step is that each promise reserves stock or capacity somewhere visible to everyone; many order and inventory systems can do this, and simple businesses can start with a shared booking calendar tied to orders.

## Diagnostic questions

- Does the stock figure sales sees include quantities already committed to other customers?
- When a date is promised, does it reduce the capacity the next salesperson sees?
- Are quoted lead times calculated from current load, or fixed?
- Do large deals agreed by senior people reach operations as quickly as routine orders?
- How often does operations learn of an overload after the dates have already been given?

## Article summary

A delivery date given by sales is a claim on stock and capacity. When sales cannot see what operations has already committed, and their own promises do not reserve anything, several reasonable promises can land on the same capacity and the customer finds out first. Showing available-to-promise figures at the point of sale, recording promises as bookings and calculating lead times from current load let sales promise what operations can deliver. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how your promises are made and how Mellorca may be able to help.
