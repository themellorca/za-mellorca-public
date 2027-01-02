---
hub: patterns
record_id: PAT-433
slug: when-inventory-problems-are-really-information-problems
title: When Inventory Problems Are Really Information Problems
description: Stock-outs, duplicate orders and month-end variances are often blamed on theft or poor purchasing. Many trace back to stock movements that were never recorded.
lead: Stock-outs, duplicate orders and month-end variances are often blamed on theft or poor purchasing. Many trace back to stock movements that were never recorded.
category: Procurement, Suppliers & Inventory
published_date: 2027-01-02
updated_date: 2027-01-02
eyebrow: Procurement, Suppliers & Inventory
pattern_family: Procurement, Suppliers & Inventory
observable_condition: The system shows stock that cannot be found, goods already in the building are reordered, and stock-takes reveal variances that are blamed on theft or careless staff.
primary_identification: Inventory information failure: physical stock movements are not tied to system records at the moment they happen, and stock statuses, units and locations are not defined, so records drift from the shelf.
commercial_value_dimensions: Working capital, margin, procurement capacity and supply resilience
sources:
  - https://learn.microsoft.com/en-us/dynamics365/supply-chain/inventory/inventory-visibility | https://learn.microsoft.com/en-us/dynamics365/supply-chain/inventory/inventory-visibility
  - https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/cycle-counting | https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/cycle-counting
summary: Stock-outs, duplicate orders and month-end variances are often blamed on theft or poor purchasing. Many trace back to stock movements that were never recorded.
layout: plain
---
## Observable condition

A Gqeberha automotive parts distributor runs out of a fast-moving brake pad while the system says there are forty on hand. A week later it places an urgent order for a filter it already has, sitting on a pallet in the receiving bay because nobody booked it in. At month end, the stock-take shows a variance large enough that the owner asks whether staff are stealing.

The response is familiar. The business tightens access to the store, orders more safety stock, schedules another full count and considers changing its stock system. Each of these has a cost. None of them stops the next variance.

When the variances are traced one by one, a different picture emerges. A customer return was put back on the shelf but never booked back into stock. A box of ten was sold as ten boxes because of a unit-of-measure mismatch. A transfer to the branch was dispatched but not received in the system. A damaged item was thrown away without a write-off. The goods were never missing. The information about them was.

## Realisation

The realisation is that most inventory problems are not problems with the goods. They are problems with the records that describe the goods. Stock moves physically all day: it arrives, is put away, picked, packed, transferred, returned, damaged and counted. Every one of those movements needs a matching record. When a movement happens without a record, or a record is made without a movement, the system and the shelf drift apart.

A business that treats this drift as a stock problem will buy more stock, count more often and guard the store more closely. A business that treats it as an information problem will ask which movements are not being recorded, by whom, and why.

**Realisation prompt:** take the five largest stock variances from your last count. For each, can you say which physical movement was not recorded correctly?

## Identification

This is a pattern of inventory information failure presenting as a stock failure. The visible symptoms are stock-outs of items the system says are available, duplicate orders for items already in the building and stock-take variances. The common assumption is theft, careless warehouse staff or a poor stock system. The structural cause is that physical movements and system records are not tied together at the moment they happen, so the record depends on someone remembering to update it later, in the right units, against the right location and status.

It is related to [why inventory numbers disagree across systems](/discovery/why-inventory-numbers-disagree-across-systems/), which looks at differences between systems. This pattern looks at the gap between the physical warehouse and any system at all.

## Diagnosis

- **Movements are recorded after the fact.** Receiving, put-away and returns are written on paper or remembered and captured later, often in batches at the end of the day.
- **Statuses are missing.** The system only knows "on hand". It has no way to say in transit, awaiting inspection, damaged, quarantined or returned, so these all become either sellable stock or nothing.
- **Units of measure are inconsistent.** Suppliers ship in cases, the business sells in units, and conversions are applied by hand.
- **Locations are vague.** Stock is "in the warehouse" rather than in a specific bin, so it exists in the system but cannot be found.
- **Counts correct numbers but not causes.** Variances are adjusted at stock-take with a single write-off line, so nobody learns which movement failed.

Modern inventory tools reflect this. [Microsoft's overview of Dynamics 365 Inventory Visibility](https://learn.microsoft.com/en-us/dynamics365/supply-chain/inventory/inventory-visibility) describes tracking separate inventory statuses such as on-hand, ordered, in transit, returned and quarantined across warehouses and channels, because a single on-hand figure cannot describe where stock really is. [Microsoft's cycle counting guidance](https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/cycle-counting) describes counting locations regularly with a mobile device, sending counts outside a tolerance for review rather than adjusting them automatically, and never showing the counter the expected quantity so that the count is independent. The principle holds in any system: small, frequent counts with reviewed differences reveal which movements are failing.

## Commercial impact

The commercial value at stake is working capital, margin, procurement capacity and resilience.

Working capital is tied up when the business compensates for unreliable records with extra safety stock and duplicate orders. Money sits on shelves to protect against information errors rather than real demand.

Margin is lost through write-offs that are actually recording errors, through emergency purchases at higher prices and through express freight to cover stock-outs that should not have happened.

Procurement capacity is consumed by checking, recounting and chasing. Buyers spend time confirming what is on hand rather than negotiating with suppliers.

Resilience suffers because a business that does not trust its stock records cannot plan for supply disruptions, seasonal peaks or new customers with confidence. The discovery note on [returns that update finance but not sellable inventory](/discovery/returns-update-finance-but-not-sellable-inventory/) shows how one unrecorded movement can affect both the books and the shelf.

There is also a trust cost inside the business. When staff suspect each other of theft for what turns out to be recording gaps, relationships suffer for no reason.

## Common misidentification

The usual response is to treat variances as shrinkage and respond with security measures. Theft does happen, and controls matter, but when most variances trace back to unrecorded movements, security alone will not close the gap.

Another response is to replace the stock system. A new system with the same habits of after-the-fact recording will produce the same variances with a better interface.

A third is to hold more stock. Extra stock hides information errors for a while, at the cost of cash, space and ageing inventory.

## Possibility

In a better state, every physical movement is recorded at the moment and place it happens, usually by scanning with a phone or handheld device. Stock has clear statuses, so goods in transit, awaiting inspection or damaged are visible but not sellable. Units of measure are defined once per item. Every item has a known location. Fast-moving and high-value items are counted in small cycles, differences are reviewed, and each significant variance is traced to the movement that caused it. The full annual count becomes a confirmation rather than a rescue.

The discovery note on [finding stock exceptions during the month instead of at month end](/discovery/finding-stock-exceptions-during-the-month-instead-of-at-month-end/) describes how to bring this forward from the stock-take to everyday work.

## Intervention

Start with evidence rather than a new system. Trace a sample of recent variances to their causes, then fix the movements that fail most often.

## Practical next actions

1. **Trace twenty variances.** From the last count, follow each significant variance back through receipts, sales, returns and transfers until you find the movement that was missed or mis-recorded.
2. **Group the causes.** Count how many come from receiving, returns, transfers, units of measure, damage or location errors.
3. **Fix the top cause first.** If returns are the biggest source, make returns booking happen at the returns bench, on the day, before the item goes back to a shelf.
4. **Add the missing statuses.** Create in-transit, awaiting inspection and damaged statuses so goods are tracked without being counted as sellable.
5. **Start cycle counting.** Count a small number of high-value or fast-moving locations each week, review differences and record the cause of each adjustment.
6. **Record at the point of movement.** Move receiving, put-away and picking to scan-based capture so records are made when the stock moves, not later.

## Diagnostic questions

- How many of your stock variances can be traced to a specific unrecorded or mis-recorded movement?
- How long after goods arrive are they booked into stock?
- Can your system tell the difference between stock that is sellable, in transit, damaged or awaiting return inspection?
- Do you know which bin or shelf each item is in?
- When you adjust stock after a count, do you record why the difference occurred?

## Article summary

When stock goes missing on paper but not on the shelf, the problem is usually the information, not the goods. Unrecorded receipts, returns, transfers and damage, missing stock statuses and inconsistent units of measure create variances that look like theft or poor purchasing. Recording movements as they happen and tracing variances to their causes releases working capital and procurement time. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where your stock records drift from the shelf and how Mellorca may be able to help.
