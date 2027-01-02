---
hub: patterns
record_id: PAT-423
slug: when-growth-exposes-fragile-fulfilment-processes
title: When Growth Exposes Fragile Fulfilment Processes
description: Order volume rises, so does the error rate, and more pickers barely help. Growth has not broken fulfilment; it has shown which steps were held together by people rather than by process.
lead: Order volume rises, so does the error rate, and more pickers barely help. Growth has not broken fulfilment; it has shown which steps were held together by people rather than by process.
category: Orders, Fulfilment & Logistics
published_date: 2027-01-02
updated_date: 2027-01-02
eyebrow: Orders, Fulfilment & Logistics
pattern_family: Orders, Fulfilment & Logistics
observable_condition: Order volume grows and fulfilment errors, overtime and cost per order rise with it; extra pickers and packers barely reduce mistakes because intake, locations and checks still depend on people.
primary_identification: Fulfilment that scales by headcount instead of design: no unified order queue, no system-held stock locations and no built-in pick or pack checks, so growth multiplies errors.
commercial_value_dimensions: Fulfilment cost per order, throughput, service quality, error and return cost, and growth capacity
sources:
  - https://www.odoo.com/documentation/17.0/applications/inventory_and_mrp/inventory/shipping_receiving/daily_operations/receipts_delivery_two_steps.html | https://www.odoo.com/documentation/17.0/applications/inventory_and_mrp/inventory/shipping_receiving/daily_operations/receipts_delivery_two_steps.html
  - https://learn.microsoft.com/en-us/dynamics365/business-central/warehouse-setup-warehouse | https://learn.microsoft.com/en-us/dynamics365/business-central/warehouse-setup-warehouse
  - https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-availability-overview | https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-availability-overview
summary: Order volume rises, so does the error rate, and more pickers barely help. Growth has not broken fulfilment; it has shown which steps were held together by people rather than by process.
layout: plain
---
## Observable condition

A Durban distributor of catering supplies grew from about sixty orders a day to nearly two hundred in eighteen months after landing two restaurant groups and launching a web shop. The warehouse process did not change. Orders still arrive by email, phone and the web store, a supervisor prints them, pickers walk the floor with paper, a packer checks each box against the printout, and the dispatch clerk books couriers one shipment at a time on the courier's website.

At sixty orders this worked. At two hundred, mistakes became daily: a box of the wrong size of cling film, a forgotten second carton, an order shipped twice because it came in by email and again through the web shop. The owner responded the way most owners do: two more pickers, a second packer and Saturday overtime. The error rate barely moved, and the cost of fulfilling each order went up.

## Realisation

The realisation is that growth did not create these problems. It revealed them. The process always depended on people catching mistakes, remembering exceptions and reconciling channels by eye. At low volume, the slack in each person's day absorbed that work. At higher volume, the slack disappears, and every weakness that was cheap to tolerate becomes expensive to repeat.

A process that only works because a few experienced people compensate for it is fragile, however smoothly it runs on a quiet Tuesday. Volume is simply the test that shows how fragile.

**Realisation prompt:** if your order volume doubled next month, which step would fail first, and is that step held together by a system or by a person?

## Identification

This is a pattern of fulfilment processes that scale by headcount rather than by design. The visible symptoms are a rising error rate as volume grows, overtime that becomes routine, new staff who take months to become reliable, and a cost per order that climbs when it should fall. The common assumption is that the business has outgrown its warehouse or its people. The structural cause is that the process has no built-in controls: steps are not defined in a system, checks depend on attention, and order intake from different channels is merged by hand.

It is related to the broader pattern described in [what growth reveals about systems that were good enough](/patterns/what-growth-reveals-about-systems-that-were-good-enough/). The distinction here is that fulfilment is physical: each weakness produces a wrong parcel, a missed delivery or a return, so the cost of fragility shows up quickly and visibly.

## Diagnosis

- **Intake is not unified.** Orders from email, phone and the web shop are keyed or printed separately, so duplicates and omissions are caught only if someone notices.
- **Stock locations live in memory.** Experienced pickers know where items are. New pickers search, guess or ask, and the warehouse slows as it hires.
- **Picking and packing are one blurred step.** Items go straight from shelf to box, so there is no point at which the order is checked against what was picked.
- **Checks rely on reading.** A packer compares a box to a printout. Accuracy falls with fatigue, and nothing records what was actually packed.
- **Dispatch is a separate manual task.** Courier bookings, waybills and customer notifications are created by hand after packing, which adds a queue at the end of the day.

Business software already treats these as configurable steps rather than personal skills. Odoo's documentation on [two-step delivery](https://www.odoo.com/documentation/17.0/applications/inventory_and_mrp/inventory/shipping_receiving/daily_operations/receipts_delivery_two_steps.html) describes picking goods from storage to an output area and then shipping them as a separate delivery order, a structure that creates a natural checkpoint between the shelf and the customer. Microsoft's guidance on [configuring warehouse processes in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/warehouse-setup-warehouse) sets out bin types, default bins for items, put-away templates and rules for picking items that expire first, so that where things are and how they move is held by the system instead of by long-serving staff. Microsoft's page on [getting an availability overview](https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-availability-overview) distinguishes quantity on hand from projected available balance, which accounts for scheduled receipts and open sales orders, the information a growing team needs before it promises stock that is already committed.

## Commercial impact

The commercial value at stake is fulfilment cost, throughput, service quality and the ability to grow without margins shrinking.

When a process scales by headcount, the cost of each order rises with volume instead of falling. Each new picker needs training and supervision, and overtime becomes a fixed cost rather than an occasional one.

Errors carry their own cost: a second courier trip, a credit note, a return to restock and, for trade customers such as restaurant groups, a mark against the business when contracts are reviewed. A larger customer often measures supplier accuracy more strictly than a small one.

Fragility also limits growth. A business that already struggles at two hundred orders a day hesitates to take on the next large account, run a promotion or open a second channel, because it knows the warehouse will not hold.

## Common misidentification

The first misreading is that the problem is staff quality. More careful people help a little, but a process that depends on care will fail under pressure regardless of who runs it.

The second is that the warehouse is too small. Space can be a constraint, but many fulfilment failures at growing businesses come from information and process gaps rather than square metres.

The third is to buy a warehouse system and expect it to fix the process on its own. Software enforces whatever process it is configured with. If the steps, locations and checks have not been defined, the system will mirror the old confusion.

## Possibility

In a sturdier state, every order from every channel lands in one queue in one system. Each item has a defined location. Picking is guided by a list sorted for the warehouse layout, and packing includes a check against what the system expects, ideally by scanning rather than reading. Courier bookings are created from the packed order, and the customer is notified from the same event. New pickers become productive in days because the system tells them where to go. Growth then adds orders to a process that absorbs them, and extra staff are hired for capacity rather than to compensate for weaknesses.

## Intervention

Start by finding where errors and delays actually occur. For two weeks, record each fulfilment error and the step where it began: intake, picking, packing or dispatch. Most businesses find that a small number of steps produce most of the problems. Then fix those steps in order, beginning with a single order queue. The [inventory and order operations](/topics/inventory-and-order-operations/) topic page collects related patterns, and our [digital operations improvement service](/services/digital-operations-improvement/) helps businesses redesign fulfilment so that it scales by process rather than by headcount. The pattern on [why fulfilment problems begin before the warehouse](/patterns/why-fulfilment-problems-begin-before-the-warehouse/) is a useful companion when intake is the weakest step.

## Practical next actions

1. **Log errors by step.** For two weeks, record every wrong, late or missing shipment and the step where it started.
2. **Unify order intake.** Bring web, email and phone orders into one queue in one system before anything is printed or picked.
3. **Give every item a location.** Assign bins or shelf codes in the system so picking does not depend on memory.
4. **Separate picking from packing.** Add a checkpoint where what was picked is confirmed against the order, by scan where possible.
5. **Generate dispatch from the order.** Create courier bookings and customer notifications from the packed order rather than retyping them.
6. **Track cost and errors per order.** Measure monthly whether cost per order and error rate fall as volume grows.

## Common questions

### We are still small; is it too early to formalise fulfilment?

It is usually easier to define locations, a single order queue and a packing check while volume is low. Doing it in the middle of a growth spurt means changing the process while it is already under strain.

### Do we need barcode scanners to make this work?

Scanning makes checks faster and more reliable, but the first gains come from a single order queue and defined locations. Scanners can be added once the process steps are clear.

### Will a more structured process slow experienced pickers down?

Experienced staff may feel slower for the first weeks. Once picking lists are sorted by location and checks are built in, the team as a whole usually moves faster because fewer orders need to be redone.

## Diagnostic questions

- Does your error rate rise when order volume rises?
- Do orders from different channels land in one place, or are they merged by hand?
- Could a new picker find every item on their first day without asking?
- Is there a point where each order is checked against what was picked?
- Is your cost per order falling or rising as the business grows?

## Article summary

When fulfilment works only because experienced people absorb its weaknesses, growth turns those weaknesses into daily errors, overtime and rising cost per order. Unifying intake, giving stock defined locations, separating picking from packing and generating dispatch from the order let the process carry more volume without carrying more people. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where the constraint sits and how Mellorca may be able to help.
