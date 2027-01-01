---
hub: patterns
record_id: PAT-413
slug: when-fulfilment-capacity-depends-on-spreadsheet-trackers
title: When Fulfilment Capacity Depends on Spreadsheet Trackers
description: If the only view of vehicles, picking hours and packing space is a shared workbook, delivery promises are only as good as its last manual update. Why capacity needs to be data, not a colour-coded sheet.
lead: If the only view of vehicles, picking hours and packing space is a shared workbook, delivery promises are only as good as its last manual update. Why capacity needs to be data, not a colour-coded sheet.
category: Orders, Fulfilment & Logistics
published_date: 2026-12-31
updated_date: 2026-12-31
eyebrow: Orders, Fulfilment & Logistics
pattern_family: Orders, Fulfilment & Logistics
observable_condition: Dispatch and fulfilment capacity is planned in a shared spreadsheet that one person rebuilds daily; sales accept orders against it and deliveries are missed when it is out of date.
primary_identification: Capacity held outside the order system: demand is recorded in the order system but vehicle, staff and packing limits are reconstructed by hand in a tracker nothing else reads.
commercial_value_dimensions: Delivery reliability, customer experience, overtime and transport cost, growth capacity and key-person risk
sources:
  - Collaborate on Excel workbooks at the same time with co-authoring - Microsoft Support | https://support.microsoft.com/en-us/office/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring-7152aa8b-b791-414c-a3bb-3024e46fb104
  - Schedule workload capacity - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/schedule-workload-capacity
related:
  - Why Sales Can Promise What Operations Cannot See | /patterns/why-sales-can-promise-what-operations-cannot-see/
  - When customers know their order is late before your team does | /patterns/when-customers-know-their-order-is-late-before-your-team-does/
  - Why Manual Picking or Allocation Rules Become Bottlenecks | /patterns/why-manual-picking-or-allocation-rules-become-bottlenecks/
summary: If the only view of vehicles, picking hours and packing space is a shared workbook, delivery promises are only as good as its last manual update. Why capacity needs to be data, not a colour-coded sheet.
layout: plain
---
## Observable condition

A Gauteng distributor of hardware and building supplies plans each day's dispatches in a shared workbook called "Dispatch Board". Every row is an order: customer, area, weight, vehicle, driver and a colour that means confirmed, waiting for stock or "call first". The dispatch controller updates it from the order system each morning, the sales team adds rush orders during the day, and the warehouse supervisor marks off what has been loaded.

On a busy Friday the board shows two trucks with spare space, so sales accept three more deliveries for the afternoon. In reality one truck is in for repairs, which the workshop noted on a separate sheet, and the other has been filled by orders the controller had not yet typed in. Two customers wait in vain. On Monday the controller rebuilds the board from scratch to be sure it is right.

Nobody would call the workbook a system. But it is the only place in the business where fulfilment capacity is visible, and every promise to a customer depends on it.

## Realisation

The realisation is that when capacity lives in a tracker, the tracker has become the business's planning system, without the controls a planning system needs. Picking hours, vehicle space, packing stations and driver availability are real limits. The order system knows what has been sold. The spreadsheet is where someone tries to work out whether what has been sold can actually leave the building, and when.

A tracker like this is often a sign of good people compensating for a gap. The controller knows things the systems do not. But the business can only promise as reliably as that one workbook, maintained by hand, is accurate at the moment someone looks at it.

**Realisation prompt:** if the person who maintains your dispatch or capacity tracker were away for a week, who would know how much work the warehouse and fleet could take on tomorrow?

## Identification

This is a pattern of capacity being calculated outside the systems that take orders. The visible symptoms are missed delivery slots, last-minute calls to customers, rush orders squeezed in at the expense of others, and a planner who rebuilds the tracker every morning. The common assumption is that the planner or the warehouse is disorganised. The structural cause is that the order system records demand but not the limits on fulfilling it, so capacity is reconstructed by hand, from memory and messages, in a file that nothing else reads.

It is a specific case of [a spreadsheet becoming a business-critical system](/patterns/when-a-spreadsheet-becomes-a-business-critical-system/). What sets fulfilment trackers apart is that they hold a constraint rather than a record: they decide how much the business can promise, so their errors turn directly into broken commitments.

## Diagnosis

- **Demand and capacity live apart.** Orders sit in the order or accounting system, while vehicles, staff rosters and packing limits live in the tracker, so nobody sees both together without copying.
- **Manual refresh.** The tracker is only as current as its last update, and updates happen when the planner has time, not when orders change.
- **Several editors, no rules.** Sales, dispatch and the warehouse all type into the same file, and two people can change the same cell with no record of who was right.
- **Hidden inputs.** Vehicle repairs, leave, public holidays and a customer's receiving hours live in other sheets, chat groups or one person's head.
- **No measure of load.** The tracker counts orders, not the weight, volume or picking time they need, so a day with few large orders looks lighter than it is.

The tools themselves describe these limits. [Microsoft's guidance on co-authoring in Excel](https://support.microsoft.com/en-us/office/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring-7152aa8b-b791-414c-a3bb-3024e46fb104) explains that co-authoring needs a supported version, files stored in OneDrive or SharePoint and AutoSave switched on, that a person on an unsupported version can leave others with a locked file, and that when two people change the same content the last saved change generally wins. That is acceptable for a shared list. It is fragile for the one file that decides what can be delivered today.

By contrast, warehouse software treats capacity as data. [Microsoft's documentation on scheduling workload capacity in Dynamics 365 Supply Chain Management](https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/schedule-workload-capacity) describes setting weight or volume limits for incoming and outgoing work at a warehouse, linking them to planned and confirmed orders, and projecting the workload against those limits over a chosen number of days. The point is not that every business needs that product, but that capacity can be held as a defined limit that orders are measured against, rather than inferred by someone reading a colour-coded sheet.

## Commercial impact

The commercial value at stake is delivery reliability, customer experience, labour cost and the business's dependence on one planner.

Every capacity error becomes a missed or rushed delivery. Rushed deliveries cost overtime, extra trips and courier charges. Missed ones cost customer goodwill and, for trade customers who plan their own work around your delivery, repeat business.

The tracker also caps growth. A business can only take on as many orders as one person can plan by hand, and that ceiling is reached long before the warehouse or fleet is genuinely full.

The planner's time is a hidden cost. Hours each day go into copying, reconciling and rebuilding rather than improving routes, loads and schedules. When that person is away, planning quality drops sharply, which is a key-person risk sitting at the centre of fulfilment.

The Impact note on [not knowing team workload and capacity](/impact/team-workload-capacity-unknown-unnecessary-hiring-missed-delivery-cost/) describes how this uncertainty leads both to missed delivery and to hiring that was not needed.

## Common misidentification

The usual response is to tidy the spreadsheet: add validation, lock some columns, build a better template. That reduces typing errors but leaves capacity disconnected from orders.

Another is to ban the tracker and tell staff to work from the order system. If the order system cannot hold vehicle, staff and packing limits, the tracker simply reappears under a new name.

A third is to add a second planner. That spreads the load but doubles the number of people editing the critical file.

## Possibility

In a better state, the business decides what its real fulfilment limits are, such as picking hours per shift, vehicle weight and volume, delivery windows by area, and records them as data that orders are measured against. Orders arrive in the planning view automatically with the weight, volume or handling time they need. Vehicle availability, leave and holidays are maintained in one place. Sales can see remaining capacity for a given day before accepting a rush order. The planner's job shifts from rebuilding the picture to making good decisions with it.

This can start small. Many businesses begin by connecting the order feed to a structured planning list and adding a few capacity fields, before deciding whether a dedicated planning or warehouse system is justified.

## Intervention

Begin by understanding the tracker rather than replacing it. Sit with the planner for a morning and list every input they use, where it comes from and how often it changes. The list shows which pieces of capacity knowledge the systems lack.

The [inventory and order operations](/topics/inventory-and-order-operations/) topic page collects related patterns, and our [digital operations improvement service](/services/digital-operations-improvement/) helps businesses move capacity planning out of fragile workbooks and into connected processes.

## Practical next actions

1. **Document the tracker.** Record every column, colour and rule in the capacity or dispatch workbook and what each one means.
2. **List the inputs.** Note where each piece of information comes from: the order system, a roster, a workshop sheet, a chat group or memory.
3. **Define capacity limits.** Agree the real constraints, such as pick hours, vehicle weight and volume and delivery windows, and write them down as numbers.
4. **Measure load, not order count.** Add weight, volume or handling time to orders so a day's true load can be compared with capacity.
5. **Connect the order feed.** Bring new and changed orders into the planning view automatically instead of retyping them each morning.
6. **Show sales the remaining capacity.** Give the people who accept rush orders a view of what is still free for the day.

## Common questions

### Is it wrong to plan fulfilment in a spreadsheet?

Not in itself. A spreadsheet is a sensible place to start, but once it is the only place capacity is visible and several people edit it, it needs the controls of a system: defined inputs, an automatic order feed and a clear owner.

### Do we need a full warehouse management system to fix this?

Not always. Many businesses get most of the benefit by recording capacity limits as data and connecting their order feed to a structured planning view, then deciding later whether a dedicated system is worth it.

### What is the first capacity limit worth recording?

Start with the constraint that most often causes missed deliveries, which for many distributors is vehicle space or picking hours on peak days. Recording one real limit well is more useful than recording several roughly.

## Diagnostic questions

- Where can someone see, in one place, both the orders due tomorrow and the capacity to fulfil them?
- How many people edit your dispatch or capacity tracker, and how are conflicting changes resolved?
- How long does it take each day to rebuild or refresh the tracker?
- Do you measure planned load by order count, or by weight, volume or handling time?
- What happens to planning quality when the tracker's owner is away?

## Article summary

When fulfilment capacity is visible only in a hand-maintained tracker, every delivery promise depends on how current one workbook is. Demand sits in the order system, capacity sits in the spreadsheet, and the planner spends their day reconciling the two. Defining real capacity limits as data, measuring load rather than order count and feeding orders in automatically makes promises reliable and removes a key-person risk. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how your fulfilment capacity is planned and how Mellorca may be able to help.
